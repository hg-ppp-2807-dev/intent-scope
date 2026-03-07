"""Routes an intent to the optimal LLM."""

import os


def determine_target_model(
    requested_model: str,
    category: str,
    risk_level: str,
    user_preferred_model: str | None = None,
) -> str:
    """Determine the optimal target model based on user intent, risk level,
    and the user's saved default model preference from Settings.
    """
    api_key = os.getenv("MISTRAL_API_KEY")
    has_mistral = bool(api_key and api_key != "your_mistral_api_key_here")

    # If they specified a concrete model (not "default"), honour it
    if requested_model and requested_model != "default" and "gpt" not in requested_model:
        return requested_model

    # Use the user's saved preference as the base model
    base_model = user_preferred_model or ("mistral/mistral-small-latest" if has_mistral else "ollama/llama3.2")

    # Smart upgrade: if the task is complex/risky, upgrade to a stronger variant
    if category == "code_gen" or risk_level == "high":
        if "mistral" in base_model and has_mistral:
            return "mistral/mistral-large-latest"
        # For ollama, upgrade to a larger model if available
        if "ollama" in base_model:
            return "ollama/llama3.2"

    return base_model

