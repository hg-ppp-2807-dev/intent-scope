"""Routes an intent to the optimal LLM.

Supports: Groq (free), Mistral AI, Ollama (local fallback).
Priority: Groq > Mistral > Ollama.
"""

import os
# pyrefly: ignore [missing-import]
import structlog

logger = structlog.get_logger()


# ── Model tiers ──────────────────────────────────────────────────
GROQ_MODELS = {
    "light": "groq/llama-3.1-8b-instant",    # Free, ultra-fast
    "heavy": "groq/llama-3.3-70b-versatile", # Free, high quality
}

MISTRAL_MODELS = {
    "light": "mistral/mistral-small-latest",
    "heavy": "mistral/mistral-large-latest",
}

OLLAMA_MODELS = {
    "light": "ollama/llama3.2",
    "heavy": "ollama/llama3.2",
}

# ── Allowlist of valid models ─────────────────────────────────────
KNOWN_VALID_MODELS: set[str] = {
    # Groq (free tier)
    "groq/llama-3.1-8b-instant",
    "groq/llama-3.3-70b-versatile",
    "groq/gemma2-9b-it",
    # Mistral
    "mistral/mistral-small-latest",
    "mistral/mistral-large-latest",
    # Ollama (local)
    "ollama/llama3.2",
}


def _get_available_provider() -> str:
    """Detect which LLM provider is configured.

    Priority: Groq > Mistral > Ollama (local fallback).
    """
    if os.getenv("GROQ_API_KEY"):
        return "groq"
    if os.getenv("MISTRAL_API_KEY") and os.getenv("MISTRAL_API_KEY") != "your_mistral_api_key_here":
        return "mistral"
    return "ollama"


def _get_tier_models(provider: str) -> dict:
    """Return the light/heavy model mapping for a provider."""
    return {
        "groq": GROQ_MODELS,
        "mistral": MISTRAL_MODELS,
        "ollama": OLLAMA_MODELS,
    }.get(provider, OLLAMA_MODELS)


def determine_target_model(
    requested_model: str,
    category: str,
    risk_level: str,
    user_preferred_model: str | None = None,
) -> str:
    """Determine the optimal target model.

    Logic:
    1. If user explicitly requested a valid model → use it
    2. If user has a valid saved default in Settings → use that as base
    3. Otherwise auto-detect provider (Groq > Mistral > Ollama)
    4. Smart upgrade: complex/risky tasks get the 'heavy' tier
    """

    # Honour explicit model requests (skip invalid/stale values)
    if (
        requested_model
        and requested_model != "default"
        and "gpt" not in requested_model
        and requested_model in KNOWN_VALID_MODELS
    ):
        return requested_model

    # Determine provider
    provider = _get_available_provider()

    # Use user preference if it's still valid
    if user_preferred_model and user_preferred_model in KNOWN_VALID_MODELS:
        if "groq/" in user_preferred_model:
            provider = "groq"
        elif "mistral/" in user_preferred_model:
            provider = "mistral"
        elif "ollama/" in user_preferred_model:
            provider = "ollama"
        base_model = user_preferred_model
    else:
        if user_preferred_model:
            logger.warning(
                "model_router.stale_model",
                stored_model=user_preferred_model,
                fallback=_get_tier_models(provider)["light"],
            )
        tier = _get_tier_models(provider)
        base_model = tier["light"]

    # Smart upgrade for complex / high-risk tasks
    needs_upgrade = category in ("code_gen", "analysis") or risk_level == "high"

    if needs_upgrade:
        tier = _get_tier_models(provider)
        return tier["heavy"]

    return base_model
