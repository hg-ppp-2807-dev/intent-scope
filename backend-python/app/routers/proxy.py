from fastapi import APIRouter, HTTPException, Request, Depends
from sqlalchemy.ext.asyncio import AsyncSession
import time

from app.core.auth import verify_virtual_key
from app.core.database import get_db
from app.models.user import User, VirtualKey
from app.models.request_log import RequestLog
from app.services.intent_analyzer import analyze_intent
from app.services.budget import check_budget, record_usage
from app.services.model_router import determine_target_model

router = APIRouter()

@router.post("/chat/completions")
async def proxy_chat(
    request: Request,
    key: VirtualKey = Depends(verify_virtual_key),
    db: AsyncSession = Depends(get_db),
):
    """Intelligent proxy for LLM chat completions."""
    from litellm import acompletion
    from sqlalchemy import select

    body = await request.json()
    requested_model = body.pop("model", "default")
    messages = body.get("messages", [])

    # 1. Intent Analysis
    prompt = messages[-1]["content"] if messages and isinstance(messages[-1], dict) and "content" in messages[-1] else ""
    if isinstance(prompt, list): 
        prompt = str(prompt)
        
    intent = await analyze_intent(prompt)

    # 2. Scope & Budget Enforcement
    check_budget(key, intent.estimated_tokens)

    # 3. Load user's preferred model from Settings
    user = await db.get(User, key.user_id)
    user_preferred_model = user.default_model if user else None

    # 4. Dynamic Model Routing (respects user's Settings preference)
    target_model = determine_target_model(requested_model, intent.category, intent.risk_level, user_preferred_model)

    # 4. Proxy LLM Call
    start_time = time.time()
    try:
        response = await acompletion(
            model=target_model,
            **body
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"LiteLLM Error: {str(e)}")

    latency_ms = (time.time() - start_time) * 1000

    # 5. Token Usage & Observability
    prompt_tokens = 0
    comp_tokens = 0
    total_tokens = 0
    
    if hasattr(response, "usage") and response.usage:
        prompt_tokens = response.usage.prompt_tokens
        comp_tokens = response.usage.completion_tokens
        total_tokens = response.usage.total_tokens
    
    await record_usage(db, key, total_tokens)

    log_entry = RequestLog(
        user_id=key.user_id,
        virtual_key_id=key.id,
        model=target_model,
        prompt_preview=prompt[:250] + "..." if len(prompt) > 250 else prompt,
        intent_category=intent.category,
        risk_level=intent.risk_level,
        prompt_tokens=prompt_tokens,
        completion_tokens=comp_tokens,
        total_tokens=total_tokens,
        latency_ms=latency_ms,
        status_code=200
    )
    db.add(log_entry)
    await db.commit()

    # LiteLLM object to dict
    if hasattr(response, "model_dump"):
        return response.model_dump()
    return dict(response)
