"""Verifica la validità di una password secondo criteri minimi di sicurezza."""

MIN_LENGTH = 8


def ha_lunghezza_minima(password: str, lunghezza_minima: int = MIN_LENGTH) -> bool:
    """Restituisce True se la password ha almeno lunghezza_minima caratteri."""
    return len(password) >= lunghezza_minima


def contiene_numero(password: str) -> bool:
    """Restituisce True se la password contiene almeno una cifra."""
    for carattere in password:
        if carattere.isdigit():
            return True
    return False


def contiene_maiuscola(password: str) -> bool:
    """Restituisce True se la password contiene almeno una lettera maiuscola."""
    for carattere in password:
        if carattere.isupper():
            return True
    return False
