"""Security utilities for API key generation and hashing."""

import hashlib
import secrets


def generate_api_key(prefix: str = "isk_") -> tuple[str, str]:
    """Generate a raw API key and its SHA-256 hash.
    
    Returns:
        tuple containing (raw_key, hashed_key)
    """
    # 32 bytes of url-safe base64 is 43 characters
    random_part = secrets.token_urlsafe(32)
    raw_key = f"{prefix}{random_part}"
    key_hash = hashlib.sha256(raw_key.encode()).hexdigest()
    
    return raw_key, key_hash


def verify_api_key(raw_key: str, expected_hash: str) -> bool:
    """Verify if a raw key matches the expected hash."""
    key_hash = hashlib.sha256(raw_key.encode()).hexdigest()
    return secrets.compare_digest(key_hash, expected_hash)
