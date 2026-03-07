"""Pydantic schemas for intent classification."""

from pydantic import BaseModel, Field


class IntentResult(BaseModel):
    """The result of classifying a user's prompt."""

    category: str = Field(
        ...,
        description="One of: code_gen, summarization, creative, data_extraction, qa, other"
    )
    risk_level: str = Field(
        ...,
        description="low, medium, or high"
    )
    estimated_tokens: int = Field(
        ...,
        description="Estimated token length of the LLM response"
    )
