"""Routes an intent to the optimal LLM.

Supports: OpenRouter (free & paid), Mistral, Ollama.
Priority: OpenRouter > Mistral > Ollama (local fallback).
"""

import os


# ── Model tiers ──────────────────────────────────────────────────
# Free OpenRouter models (no API cost)
OPENROUTER_FREE = {
    "light": "openrouter/google/gemma-2-9b-it:free",
    "heavy": "openrouter/meta-llama/llama-3.1-8b-instruct:free",
}

MISTRAL_MODELS = {
    "light": "mistral/mistral-small-latest",
    "heavy": "mistral/mistral-large-latest",
}

OLLAMA_MODELS = {
    "light": "ollama/llama3.2",
    "heavy": "ollama/llama3.2",
}

# ── Allowlist of currently-live models ───────────────────────────
# Update this set whenever OpenRouter adds/removes free endpoints.
# Any user-saved preference NOT in this set is silently re-mapped
# to the provider's safe default to avoid 404 crashes.
KNOWN_VALID_MODELS: set[str] = {
    # OpenRouter free
    "openrouter/google/gemma-2-9b-it:free",
    "openrouter/meta-llama/llama-3.1-8b-instruct:free",
    "openrouter/deepseek/deepseek-r1:free",
    "openrouter/qwen/qwen3-8b:free",
    # Mistral
    "mistral/mistral-small-latest",
    "mistral/mistral-large-latest",
    # Ollama (local — always valid)
    "ollama/llama3.2",
}


def _get_available_provider() -> str:
    """Detect which LLM provider is configured."""
    if os.getenv("OPENROUTER_API_KEY"):
        return "openrouter"
    if os.getenv("MISTRAL_API_KEY") and os.getenv("MISTRAL_API_KEY") != "your_mistral_api_key_here":
        return "mistral"
    return "ollama"


def _get_tier_models(provider: str) -> dict:
    """Return the light/heavy model mapping for a provider."""
    return {
        "openrouter": OPENROUTER_FREE,
        "mistral": MISTRAL_MODELS,
        "ollama": OLLAMA_MODELS,
    }.get(provider, OLLAMA_MODELS)


def _validate_model(model: str | None, provider: str) -> str | None:
    """Return the model if it is still valid, else fall back to provider default.

    Prevents crashes when OpenRouter silently removes a free-tier endpoint
    that was previously saved as a user preference.
    """
    if model is None:
        return None
    if model in KNOWN_VALID_MODELS:
        return model
    # Stale / removed model — log and fall back to provider default
    import structlog
    structlog.get_logger().warning(
        "model_router.stale_model",
        stored_model=model,
        fallback=_get_tier_models(provider)["light"],
    )
    return None  # triggers auto-detection below


def determine_target_model(
    requested_model: str,
    category: str,
    risk_level: str,
    user_preferred_model: str | None = None,
) -> str:
    """Determine the optimal target model.

    Logic:
    1. If user explicitly requested a specific model → use it
    2. If user has a saved default in Settings → use that as base
    3. Otherwise auto-detect provider (OpenRouter > Mistral > Ollama)
    4. Smart upgrade: complex/risky tasks get the "heavy" tier
    """

    # Honour explicit model requests
    if (
        requested_model
        and requested_model != "default"
        and "gpt" not in requested_model
    ):
        return requested_model

    # Determine base model from user preference or auto-detect
    provider = _get_available_provider()

    if user_preferred_model:
        # Detect provider from the stored model string first so the
        # validator can pick the right fallback if the model is stale.
        if "openrouter/" in user_preferred_model:
            provider = "openrouter"
        elif "mistral/" in user_preferred_model:
            provider = "mistral"
        elif "ollama/" in user_preferred_model:
            provider = "ollama"

        validated = _validate_model(user_preferred_model, provider)
        if validated:
            base_model = validated
        else:
            # Stale preference — use current provider's light default
            tier = _get_tier_models(provider)
            base_model = tier["light"]
    else:
        tier = _get_tier_models(provider)
        base_model = tier["light"]

    # Smart upgrade for complex / high-risk tasks
    needs_upgrade = category in ("code_gen", "analysis") or risk_level == "high"

    if needs_upgrade:
        tier = _get_tier_models(provider)
        return tier["heavy"]

    return base_model
