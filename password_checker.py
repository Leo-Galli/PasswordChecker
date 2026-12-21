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


def verifica_password(password: str) -> list[str]:
    """Restituisce l'elenco dei requisiti non soddisfatti dalla password."""
    errori: list[str] = []

    if not ha_lunghezza_minima(password):
        errori.append(f"deve contenere almeno {MIN_LENGTH} caratteri")
    if not contiene_numero(password):
        errori.append("deve contenere almeno un numero")
    if not contiene_maiuscola(password):
        errori.append("deve contenere almeno una lettera maiuscola")

    return errori


def chiedi_password() -> str:
    """Continua a chiedere una password finché non soddisfa tutti i criteri."""
    while True:
        password = input("Inserisci una password: ")
        errori = verifica_password(password)

        if not errori:
            return password

        print("Password non valida:")
        for errore in errori:
            print(f"  - {errore}")
        print()


def main() -> None:
    """Avvia la verifica interattiva della password."""
    print(f"Criteri password: almeno {MIN_LENGTH} caratteri, almeno un numero, almeno una maiuscola.\n")
    try:
        chiedi_password()
    except (KeyboardInterrupt, EOFError):
        print("\nOperazione annullata.")
        return
    print("Password valida! Impostazione completata.")


if __name__ == "__main__":
    main()
