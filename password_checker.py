"""Verifica la validità di una password secondo criteri minimi di sicurezza."""

MIN_LENGTH = 8


def ha_lunghezza_minima(password: str, lunghezza_minima: int = MIN_LENGTH) -> bool:
    """Restituisce True se la password ha almeno lunghezza_minima caratteri."""
    return len(password) >= lunghezza_minima
