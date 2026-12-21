<div align="center">

<a href="https://github.com/Leo-Galli/PasswordChecker/blob/main/password_checker.py"><img src="https://capsule-render.vercel.app/api?type=waving&height=200&color=0:0b0d12,55:161b2b,100:2f3d63&text=Funzionamento&fontColor=e6e9f2&fontSize=56&fontAlignY=45&animation=twinkling" alt="Funzionamento" width="100%" /></a>

<img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=500&size=16&color=8FA3D9&center=true&vCenter=true&width=560&height=34&duration=2800&pause=1200&lines=Come+funziona+password_checker.py;Controlli+con+len,+isdigit+e+isupper;Ciclo+while+e+gestione+errori;Esempi+di+esecuzione+reali" alt="Come funziona password_checker.py" />

<p>
  <a href="https://github.com/Leo-Galli/PasswordChecker/blob/main/password_checker.py"><img src="https://skillicons.dev/icons?i=py&theme=dark" width="44" height="44" alt="Python" /></a>&nbsp;
  <a href="https://github.com/Leo-Galli/PasswordChecker/blob/main/README.md"><img src="https://skillicons.dev/icons?i=markdown&theme=dark" width="44" height="44" alt="Markdown" /></a>&nbsp;
  <a href="https://github.com/Leo-Galli/PasswordChecker"><img src="https://skillicons.dev/icons?i=github&theme=dark" width="44" height="44" alt="GitHub" /></a>
</p>

</div>

<br/>

Questa guida spiega passo per passo il funzionamento di [password_checker.py](https://github.com/Leo-Galli/PasswordChecker/blob/main/password_checker.py): come sono strutturati i controlli, perché lo script è organizzato in funzioni brevi e come il ciclo `while` gestisce la ripetizione dell'input finché la password non è valida.

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=REQUISITI+TRACCIA" alt="Requisiti traccia" /></p>

Il programma chiede una password da tastiera e ripete la richiesta finché non rispetta tutti e tre i criteri:

| Requisito | Condizione | Funzione / costrutto Python |
|---|---|---|
| Lunghezza minima | Almeno `8` caratteri | [`len(s)`](https://docs.python.org/3/library/functions.html#len) |
| Numero | Almeno una cifra | [`s.isdigit()`](https://docs.python.org/3/library/stdtypes.html#str.isdigit) con [`any()`](https://docs.python.org/3/library/functions.html#any) |
| Maiuscola | Almeno una lettera maiuscola | [`s.isupper()`](https://docs.python.org/3/library/stdtypes.html#str.isupper) con [`any()`](https://docs.python.org/3/library/functions.html#any) |
| Ripetizione | Continua finché la password è valida | [`while True`](https://docs.python.org/3/reference/compound_stmts.html#while) |

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=FLUSSO+ESECUTIVO" alt="Flusso esecutivo" /></p>

```mermaid
flowchart TD
    A["main()"] --> B["Stampa criteri con MIN_LENGTH"]
    B --> C["chiedi_password()"]
    C --> D["input('Inserisci una password: ')"]
    D --> E["verifica_password(password)"]
    E --> F{"Lista errori vuota?"}
    F -- "No" --> G["Stampa i criteri mancanti"]
    G --> D
    F -- "Si" --> H["Ritorna password valida"]
    H --> I["Stampa 'Password valida!' e termina"]
    C -. "Ctrl+C / EOF" .-> J["Stampa 'Operazione annullata.'"]
```

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=ANALISI+DEL+CODICE" alt="Analisi del codice" /></p>

### 1. Costante `MIN_LENGTH`

```python
MIN_LENGTH = 8
```

Salva la lunghezza minima in un solo punto. Viene riutilizzata in `ha_lunghezza_minima`, `verifica_password` e `main`, così se il requisito cambia basta modificare una sola riga.

### 2. `ha_lunghezza_minima(password)`

```python
def ha_lunghezza_minima(password: str) -> bool:
    return len(password) >= MIN_LENGTH
```

Confronta `len(password)` con `MIN_LENGTH` e restituisce direttamente `True` o `False`. Anche spazi e simboli rientrano nel conteggio.

### 3. `contiene_numero(password)`

```python
def contiene_numero(password: str) -> bool:
    return any(c.isdigit() for c in password)
```

Controlla i caratteri della stringa con `c.isdigit()`. Grazie a `any(...)`, Python si ferma al **primo** carattere che soddisfa la condizione (uscita anticipata), senza scorrere il resto della stringa. Se la stringa è vuota o non contiene cifre, restituisce `False`.

### 4. `contiene_maiuscola(password)`

```python
def contiene_maiuscola(password: str) -> bool:
    return any(c.isupper() for c in password)
```

Usa la stessa logica con `c.isupper()`: restituisce `True` appena trova almeno una lettera maiuscola e ignora numeri, spazi e punteggiatura.

### 5. `verifica_password(password)`

```python
def verifica_password(password: str) -> list[str]:
    errori = []
    if not ha_lunghezza_minima(password):
        errori.append(f"almeno {MIN_LENGTH} caratteri")
    if not contiene_numero(password):
        errori.append("almeno un numero")
    if not contiene_maiuscola(password):
        errori.append("almeno una lettera maiuscola")
    return errori
```

Esegue tutti e tre i controlli invece di fermarsi al primo errore e raccoglie nella lista `errori` solo i requisiti mancanti. Se la lista è vuota (`[]`), la password è valida.

### 6. `chiedi_password()`

```python
def chiedi_password() -> str:
    while True:
        password = input("Inserisci una password: ")
        errori = verifica_password(password)
        if not errori:
            return password
        print("Password non valida: " + ", ".join(errori) + ".")
```

- `while True` ripete la richiesta finché non viene eseguita `return password`.
- `input(...)` legge la stringa così com'è (toglie solo il `\n` finale, senza rimuovere spazi digitati dall'utente).
- `if not errori:` è vero quando la lista è vuota.
- `", ".join(errori)` stampa tutti i requisiti mancanti su un'unica riga chiara.

### 7. `main()` e avvio diretto

```python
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
```

- `try / except (KeyboardInterrupt, EOFError)` evita errori grezzi se l'utente preme `Ctrl+C` o se l'input termina in modo inatteso (`EOF`).
- `if __name__ == "__main__":` fa partire `main()` solo quando esegui direttamente `python password_checker.py`, permettendo di importare le funzioni senza avviare il ciclo interattivo.

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=TRACCIA+ESEMPI" alt="Traccia esempi" /></p>

| Input | `len(s) >= 8` | `isdigit()` | `isupper()` | Esito |
|---|---|---|---|---|
| `""` (vuota) | Falso (`0`) | Falso | Falso | Ripete (3 criteri mancanti) |
| `ciao` | Falso (`4`) | Falso | Falso | Ripete (3 criteri mancanti) |
| `SoloLettere` | Vero (`11`) | Falso | Vero | Ripete (manca un numero) |
| `senzamaiusc1` | Vero (`12`) | Vero | Falso | Ripete (manca una maiuscola) |
| `Sic1` | Falso (`4`) | Vero | Vero | Ripete (meno di 8 caratteri) |
| `12345678` | Vero (`8`) | Vero | Falso | Ripete (manca una maiuscola) |
| `ABCDEFGH` | Vero (`8`) | Falso | Vero | Ripete (manca un numero) |
| `   A1   ` | Vero (`8`) | Vero | Vero | Valida (gli spazi contano) |
| `Password1` | Vero (`9`) | Vero | Vero | Valida, esce dal ciclo `while` |

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=CASI+PARTICOLARI" alt="Casi particolari" /></p>

- **Stringa vuota**: `len("")` è `0` e `any(...)` restituisce `False`, quindi vengono segnalati tutti e tre i criteri.
- **Spazi**: non viene chiamato `.strip()`, quindi gli spazi sono considerati caratteri validi della password.
- **Caratteri speciali**: sono accettati e conteggiati nella lunghezza, ma non obbligatori.
- **Cifre Unicode**: `str.isdigit()` riconosce anche cifre non ASCII (ad esempio gli apici numerici come `²`).
- **Interruzione (`Ctrl+C` / `EOF`)**: gestita in `main()` con il messaggio `Operazione annullata.`

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=MANUALI+PYTHON" alt="Manuali Python" /></p>

- [The `while` statement](https://docs.python.org/3/reference/compound_stmts.html#while)
- [Built-in Functions: `len()`](https://docs.python.org/3/library/functions.html#len)
- [Built-in Functions: `any()`](https://docs.python.org/3/library/functions.html#any)
- [String Methods: `str.isdigit()`](https://docs.python.org/3/library/stdtypes.html#str.isdigit)
- [String Methods: `str.isupper()`](https://docs.python.org/3/library/stdtypes.html#str.isupper)
- [Built-in Functions: `input()`](https://docs.python.org/3/library/functions.html#input) e [`print()`](https://docs.python.org/3/library/functions.html#print)
- [Built-in Exceptions: `EOFError` e `KeyboardInterrupt`](https://docs.python.org/3/library/exceptions.html#EOFError)

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center">
  <a href="https://github.com/Leo-Galli/PasswordChecker/blob/main/README.md"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=14&color=F8FAFC&center=true&vCenter=true&width=220&height=40&duration=1&pause=1000000&background=2F3D63&lines=Torna+al+README" alt="Torna al README" /></a>&nbsp;
  <a href="https://github.com/Leo-Galli/PasswordChecker/blob/main/password_checker.py"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=14&color=F8FAFC&center=true&vCenter=true&width=220&height=40&duration=1&pause=1000000&background=5A4A1E&lines=Codice+Sorgente" alt="Codice Sorgente" /></a>
</p>

<p align="center"><sub><i>Codice essenziale, controlli chiari, comportamento prevedibile.</i></sub></p>

<img src="https://capsule-render.vercel.app/api?type=waving&section=footer&height=110&color=0:0b0d12,55:161b2b,100:2f3d63" alt="" width="100%" />
