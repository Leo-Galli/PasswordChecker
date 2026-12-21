# Verifica password: almeno 8 caratteri, un numero e una lettera maiuscola.
MIN_LENGTH = 8


def ha_lunghezza_minima(password: str) -> bool:
    return len(password) >= MIN_LENGTH


def contiene_numero(password: str) -> bool:
    return any(c.isdigit() for c in password)


def contiene_maiuscola(password: str) -> bool:
    return any(c.isupper() for c in password)


def verifica_password(password: str) -> list[str]:
    errori = []
    if not ha_lunghezza_minima(password):
        errori.append(f"almeno {MIN_LENGTH} caratteri")
    if not contiene_numero(password):
        errori.append("almeno un numero")
    if not contiene_maiuscola(password):
        errori.append("almeno una lettera maiuscola")
    return errori


def chiedi_password() -> str:
    while True:
        password = input("Inserisci una password: ")
        errori = verifica_password(password)
        if not errori:
            return password
        print("Password non valida: " + ", ".join(errori) + ".")


def main() -> None:
    print(f"Criteri: almeno {MIN_LENGTH} caratteri, un numero, una maiuscola.")
    try:
        chiedi_password()
    except (KeyboardInterrupt, EOFError):
        print("\nOperazione annullata.")
        return
    print("Password valida!")


if __name__ == "__main__":
    main()
