export const MIN_LENGTH = 8;

export const REPO_URL = "https://github.com/Leo-Galli/PasswordChecker";

export type CharKind = "upper" | "digit" | "other";

export interface CheckResult {
  hasMinLength: boolean;
  hasDigit: boolean;
  hasUpper: boolean;
  digitCount: number;
  upperCount: number;
  errors: string[];
  isValid: boolean;
}

export interface LoopAttempt {
  id: number;
  masked: string;
  length: number;
  errors: string[];
  isValid: boolean;
}

export const SAMPLE_PASSWORDS = [
  { value: "ciao", label: "ciao" },
  { value: "SoloLettere", label: "SoloLettere" },
  { value: "senzamaiusc1", label: "senzamaiusc1" },
  { value: "Password1", label: "Password1" },
] as const;

export function haLunghezzaMinima(password: string, minLength = MIN_LENGTH): boolean {
  return password.length >= minLength;
}

export function isDigitChar(char: string): boolean {
  return /\p{Nd}/u.test(char);
}

export function isUpperChar(char: string): boolean {
  return char !== char.toLowerCase() && char === char.toUpperCase();
}

export function classifyChar(char: string): CharKind {
  if (isUpperChar(char)) return "upper";
  if (isDigitChar(char)) return "digit";
  return "other";
}

export function verificaPassword(password: string): CheckResult {
  const chars = Array.from(password);
  let digitCount = 0;
  let upperCount = 0;

  for (const ch of chars) {
    if (isDigitChar(ch)) digitCount += 1;
    if (isUpperChar(ch)) upperCount += 1;
  }

  const hasMinLength = haLunghezzaMinima(password);
  const hasDigit = digitCount > 0;
  const hasUpper = upperCount > 0;
  const errors: string[] = [];

  if (!hasMinLength) {
    errors.push(`deve contenere almeno ${MIN_LENGTH} caratteri`);
  }
  if (!hasDigit) {
    errors.push("deve contenere almeno un numero");
  }
  if (!hasUpper) {
    errors.push("deve contenere almeno una lettera maiuscola");
  }

  return {
    hasMinLength,
    hasDigit,
    hasUpper,
    digitCount,
    upperCount,
    errors,
    isValid: errors.length === 0,
  };
}

export const PYTHON_SOURCE = `"""Verifica la validità di una password secondo criteri minimi di sicurezza."""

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
    print(f"Criteri password: almeno {MIN_LENGTH} caratteri, almeno un numero, almeno una maiuscola.\\n")
    try:
        chiedi_password()
    except (KeyboardInterrupt, EOFError):
        print("\\nOperazione annullata.")
        return
    print("Password valida! Impostazione completata.")


if __name__ == "__main__":
    main()`;
