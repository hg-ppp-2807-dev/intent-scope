"""LLM proxy router — forwards requests through LiteLLM."""

import os

from fastapi import APIRouter, HTTPException, Request

router = APIRouter()


@router.post("/chat/completions")
async def proxy_chat(request: Request):
    """Proxy a chat completion request through LiteLLM.

    TODO: add auth, intent analysis, scoping, and budget enforcement.
    """
    from litellm import acompletion

    body = await request.json()
    try:
        response = await acompletion(
            model=body.pop("model", "openai/gpt-4o-mini"),
            api_key=os.getenv("OPENAI_API_KEY"),
            **body,
        )
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
