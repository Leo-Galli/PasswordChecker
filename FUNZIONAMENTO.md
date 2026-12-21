<div align="center">

<a href="https://password-checker.another-horizon.eu"><img src="https://capsule-render.vercel.app/api?type=waving&height=200&color=0:0b0d12,55:161b2b,100:2f3d63&text=Funzionamento&fontColor=e6e9f2&fontSize=56&fontAlignY=45&animation=twinkling" alt="Funzionamento" width="100%" /></a>

<img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=500&size=16&color=8FA3D9&center=true&vCenter=true&width=580&height=34&duration=2800&pause=1200&lines=Documentazione+completa+del+progetto;Analisi+di+ogni+funzione+Python;Architettura+web,+Contributors+e+SEO;Controlli+automatici+CI" alt="Documentazione completa del progetto" />

<p>
  <a href="https://github.com/Leo-Galli/PasswordChecker/blob/main/password_checker.py"><img src="https://skillicons.dev/icons?i=py&theme=dark" width="44" height="44" alt="Python" /></a>&nbsp;
  <a href="https://password-checker.another-horizon.eu"><img src="https://skillicons.dev/icons?i=react,ts,vite,tailwind&theme=dark" height="44" alt="Website" /></a>&nbsp;
  <a href="https://github.com/Leo-Galli/PasswordChecker/blob/main/.github/workflows/ci.yml"><img src="https://skillicons.dev/icons?i=githubactions&theme=dark" width="44" height="44" alt="CI" /></a>&nbsp;
  <a href="https://github.com/Leo-Galli/PasswordChecker"><img src="https://skillicons.dev/icons?i=github&theme=dark" width="44" height="44" alt="GitHub" /></a>
</p>

</div>

<br/>

Questa guida documenta ogni parte del repository **PasswordChecker**: la traccia di partenza, il funzionamento dettagliato dello script [password_checker.py](https://github.com/Leo-Galli/PasswordChecker/blob/main/password_checker.py), i concetti di Python utilizzati con relativi manuali ufficiali, l'architettura del sito web pubblicato su **[password-checker.another-horizon.eu](https://password-checker.another-horizon.eu)**, la configurazione SEO/Vercel e i controlli automatici GitHub Actions.

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=PANORAMICA+TRACCIA" alt="Panoramica traccia" /></p>

Il programma chiede ripetutamente all'utente di inserire una password da terminale e termina solo quando la stringa inserita soddisfa contemporaneamente tre requisiti:

| Requisito | Regola | Costrutto Python |
|---|---|---|
| Lunghezza minima | Almeno `8` caratteri | [`len(s)`](https://docs.python.org/3/library/functions.html#len) |
| Numero | Almeno una cifra numerica | [`s.isdigit()`](https://docs.python.org/3/library/stdtypes.html#str.isdigit) |
| Maiuscola | Almeno una lettera maiuscola | [`s.isupper()`](https://docs.python.org/3/library/stdtypes.html#str.isupper) |
| Ripetizione | Continua finché la password è valida | [`while True`](https://docs.python.org/3/reference/compound_stmts.html#while) |

Lo script non utilizza librerie esterne: tutto si basa sulla libreria standard di Python 3.

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=FLUSSO+ESECUTIVO" alt="Flusso esecutivo" /></p>

```mermaid
flowchart TD
    A["Avvio: if __name__ == '__main__'"] --> B["main()"]
    B --> C["Stampa criteri usando MIN_LENGTH"]
    C --> D["try: chiedi_password()"]
    D --> E["Ciclo while True"]
    E --> F["input('Inserisci una password: ')"]
    F --> G["verifica_password(password)"]
    G --> H["ha_lunghezza_minima(password)"]
    G --> I["contiene_numero(password)"]
    G --> J["contiene_maiuscola(password)"]
    H --> K{"errori vuota?"}
    I --> K
    J --> K
    K -- "No" --> L["Stampa ogni requisito mancante"]
    L --> E
    K -- "Si" --> M["return password"]
    M --> N["Stampa conferma e termina"]
    D -. "KeyboardInterrupt / EOFError" .-> O["Stampa 'Operazione annullata.' e return"]
```

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=ANALISI+DEL+CODICE" alt="Analisi del codice" /></p>

### 1. Costante globale `MIN_LENGTH`

```python
MIN_LENGTH = 8
```

Centralizzare la soglia minima in una costante evita di ripetere il numero `8` in più punti (`ha_lunghezza_minima`, `verifica_password` e `main`). Per cambiare la lunghezza minima basta modificare una sola riga.

### 2. Controllo lunghezza: `ha_lunghezza_minima`

```python
def ha_lunghezza_minima(password: str, lunghezza_minima: int = MIN_LENGTH) -> bool:
    """Restituisce True se la password ha almeno lunghezza_minima caratteri."""
    return len(password) >= lunghezza_minima
```

- Riceve la stringa `password` e un parametro opzionale `lunghezza_minima` che di default vale `MIN_LENGTH` (`8`).
- `len(password)` restituisce il numero totale di caratteri (inclusi spazi, simboli e lettere accentate).
- Ritorna direttamente un booleano (`True` o `False`).

### 3. Controllo cifra numerica: `contiene_numero`

```python
def contiene_numero(password: str) -> bool:
    """Restituisce True se la password contiene almeno una cifra."""
    for carattere in password:
        if carattere.isdigit():
            return True
    return False
```

- Scorre la stringa un carattere alla volta con un ciclo `for`.
- Appena `carattere.isdigit()` restituisce `True`, la funzione esce subito (**uscita anticipata**) senza scorrere il resto della stringa.
- Se il ciclo termina senza trovare cifre (incluso il caso di stringa vuota `""`), ritorna `False`.

### 4. Controllo maiuscola: `contiene_maiuscola`

```python
def contiene_maiuscola(password: str) -> bool:
    """Restituisce True se la password contiene almeno una lettera maiuscola."""
    for carattere in password:
        if carattere.isupper():
            return True
    return False
```

- Usa la stessa struttura di `contiene_numero` con `carattere.isupper()`.
- I caratteri non alfabetici (cifre, spazi, punteggiatura) danno `False` e vengono semplicemente ignorati.
- Anche qui è presente l'uscita anticipata al primo riscontro positivo.

### 5. Aggregazione dei criteri: `verifica_password`

```python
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
```

- Non si ferma al primo controllo fallito: raccoglie **tutti** i requisiti mancanti in `errori`.
- Una lista vuota (`[]`) indica una password valida.
- Questo approccio permette all'utente di capire subito cosa correggere in un solo tentativo.

### 6. Ciclo interattivo: `chiedi_password`

```python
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
```

- `while True` mantiene il programma nel ciclo finché non viene eseguita `return password`.
- `input(...)` legge la riga inserita da tastiera rimuovendo solo il carattere di fine riga (`\n`), **senza** alterare gli eventuali spazi digitati dall'utente.
- In Python una lista vuota è valutata come falsa (`bool([]) == False`), quindi `if not errori:` è vero solo quando non ci sono errori.
- Se almeno un criterio manca, vengono stampati tutti i messaggi della lista e il ciclo riparte da `input(...)`.

### 7. Entry point e gestione interruzioni: `main`

```python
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
```

- `try / except (KeyboardInterrupt, EOFError)` intercetta sia `Ctrl+C` da terminale sia la fine dello stream (`EOF`, ad esempio quando l'input arriva da un file o da una pipe) evitando un traceback grezzo.
- `if __name__ == "__main__":` assicura che `main()` parta solo quando lo script è eseguito direttamente (`python password_checker.py`) e non quando viene importato da altri file o dai controlli CI.

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=TRACCIA+ESEMPI" alt="Traccia esempi" /></p>

| Input | `len(s) >= 8` | `isdigit()` | `isupper()` | Numero errori | Esito |
|---|---|---|---|---|---|
| `""` (vuota) | Falso (`0`) | Falso | Falso | `3` | Ripete la richiesta |
| `ciao` | Falso (`4`) | Falso | Falso | `3` | Ripete la richiesta |
| `SoloLettere` | Vero (`11`) | Falso | Vero | `1` | Ripete (manca numero) |
| `senzamaiusc1` | Vero (`12`) | Vero | Falso | `1` | Ripete (manca maiuscola) |
| `Sic1` | Falso (`4`) | Vero | Vero | `1` | Ripete (troppa corta) |
| `12345678` | Vero (`8`) | Vero | Falso | `1` | Ripete (manca maiuscola) |
| `ABCDEFGH` | Vero (`8`) | Falso | Vero | `1` | Ripete (manca numero) |
| `   A1   ` | Vero (`8`) | Vero | Vero | `0` | Accettata (gli spazi contano) |
| `Password1` | Vero (`9`) | Vero | Vero | `0` | Accettata, esce dal ciclo `while` |

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=CASI+PARTICOLARI" alt="Casi particolari" /></p>

- **Stringa vuota (`""`)**: `len("")` è `0`, i cicli `for` non eseguono iterazioni e vengono segnalati tutti e tre i requisiti.
- **Spazi interni o esterni**: non viene chiamata `.strip()`, quindi gli spazi restano parte integrante della password e contribuiscono alla lunghezza.
- **Caratteri speciali**: sono consentiti e conteggiati da `len()`, ma non obbligatori secondo la traccia.
- **Caratteri Unicode**: in Python `str.isdigit()` riconosce anche cifre Unicode (es. apici numerici come `²`); nella versione web viene usato `\p{Nd}` per le cifre decimali standard.
- **Terminazione improvvisa (`Ctrl+C` / `EOF`)**: gestita in `main()` con il messaggio `Operazione annullata.` e uscita senza errori.

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=WEB+APP+E+VERCEL" alt="Web app e Vercel" /></p>

La cartella [website/](https://github.com/Leo-Galli/PasswordChecker/tree/main/website) contiene la controparte web interattiva pubblicata su **[https://password-checker.another-horizon.eu](https://password-checker.another-horizon.eu)**, costruita con **React 19**, **TypeScript**, **Vite 6** e **Tailwind CSS v4**.

| File | Responsabilità |
|---|---|
| [website/src/lib/checker.ts](https://github.com/Leo-Galli/PasswordChecker/blob/main/website/src/lib/checker.ts) | Replica in TypeScript della logica Python (`verificaPassword`, classificazione caratteri, esempi rapidi e copia del sorgente `password_checker.py`) |
| [website/src/components/CharMatrix.tsx](https://github.com/Leo-Galli/PasswordChecker/blob/main/website/src/components/CharMatrix.tsx) | Griglia visiva che evidenzia ogni singolo carattere come maiuscola (`isupper`), cifra (`isdigit`) o altro |
| [website/src/components/PythonCode.tsx](https://github.com/Leo-Galli/PasswordChecker/blob/main/website/src/components/PythonCode.tsx) | Visualizzatore di `password_checker.py` con numerazione righe, evidenziazione sintattica e copia negli appunti |
| [website/src/components/ContributorsPage.tsx](https://github.com/Leo-Galli/PasswordChecker/blob/main/website/src/components/ContributorsPage.tsx) | Pagina `/contributors` che interroga live l'API pubblica GitHub (`repos/Leo-Galli/PasswordChecker/contributors`) con gestione loading, errori e rate limit |
| [website/src/App.tsx](https://github.com/Leo-Galli/PasswordChecker/blob/main/website/src/App.tsx) | Layout principale, validatore live, simulatore stdout del ciclo `while`, routing client-side (`/` e `/contributors`) e aggiornamento dinamico dei metadati SEO |
| [website/vercel.json](https://github.com/Leo-Galli/PasswordChecker/blob/main/website/vercel.json) | Configurazione deploy Vercel (`npm ci`, `npm run build`, output `dist`, rewrite SPA, `trailingSlash: false`, header di sicurezza e `Cache-Control`) |
| [website/index.html](https://github.com/Leo-Galli/PasswordChecker/blob/main/website/index.html) | Metadati SEO completi, Open Graph, Twitter Card, canonical, `hreflang` e dati strutturati JSON-LD (`WebSite`, `WebApplication`, `SoftwareSourceCode`) |
| `website/public/` | `robots.txt`, `sitemap.xml`, `site.webmanifest`, `favicon.svg`, `apple-touch-icon.png`, `icon-512.png` e `og-image.png` (`1200×630`) |

### Come funziona il deploy su Vercel

Importando il repository su Vercel con **Root Directory** impostata su `website`, la piattaforma legge automaticamente `vercel.json`: installa le dipendenze con `npm ci`, esegue `tsc --noEmit && vite build`, pubblica `dist/` e applica il rewrite verso `/index.html` affinché anche la rotta diretta `/contributors` risponda correttamente.

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=CONTROLLI+CI" alt="Controlli CI" /></p>

Il workflow [.github/workflows/ci.yml](https://github.com/Leo-Galli/PasswordChecker/blob/main/.github/workflows/ci.yml) viene eseguito automaticamente ad ogni `push` e `pull_request` verso `main` con due job indipendenti:

| Job | Passaggi eseguiti |
|---|---|
| `Python Checks` | Compilazione sintattica (`python -m py_compile password_checker.py`), asserzioni sulle funzioni di validazione (`ha_lunghezza_minima`, `contiene_numero`, `contiene_maiuscola`, `verifica_password`), test del ciclo `while` con input concatenato e verifica chiusura pulita su `EOF` |
| `Website Build` | Installazione deterministica (`npm ci`), controllo tipi TypeScript (`npm run typecheck`) e build di produzione (`npm run build`) nella cartella `website/` |

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=MANUALI+E+FONTI" alt="Manuali e fonti" /></p>

- [Python Reference — `while` statement](https://docs.python.org/3/reference/compound_stmts.html#while)
- [Python Library — `len()`](https://docs.python.org/3/library/functions.html#len)
- [Python Library — `str.isdigit()`](https://docs.python.org/3/library/stdtypes.html#str.isdigit)
- [Python Library — `str.isupper()`](https://docs.python.org/3/library/stdtypes.html#str.isupper)
- [Python Library — `input()`](https://docs.python.org/3/library/functions.html#input) e [`print()`](https://docs.python.org/3/library/functions.html#print)
- [Python Library — `EOFError` e `KeyboardInterrupt`](https://docs.python.org/3/library/exceptions.html#EOFError)
- [GitHub REST API — Repository Contributors](https://docs.github.com/en/rest/repos/repos#list-repository-contributors)
- [Vercel Docs — Configuring Projects (`vercel.json`)](https://vercel.com/docs/projects/project-configuration)

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center">
  <a href="https://password-checker.another-horizon.eu"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=14&color=F8FAFC&center=true&vCenter=true&width=200&height=40&duration=1&pause=1000000&background=2F3D63&lines=Sito+Web" alt="Sito Web" /></a>&nbsp;
  <a href="https://github.com/Leo-Galli/PasswordChecker/blob/main/README.md"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=14&color=F8FAFC&center=true&vCenter=true&width=200&height=40&duration=1&pause=1000000&background=5A4A1E&lines=Torna+al+README" alt="Torna al README" /></a>&nbsp;
  <a href="https://github.com/Leo-Galli/PasswordChecker/blob/main/password_checker.py"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=14&color=F8FAFC&center=true&vCenter=true&width=200&height=40&duration=1&pause=1000000&background=1F2A44&lines=Codice+Sorgente" alt="Codice Sorgente" /></a>
</p>

<p align="center"><sub><i>Ogni controllo una funzione, ogni errore un messaggio chiaro.</i></sub></p>

<img src="https://capsule-render.vercel.app/api?type=waving&section=footer&height=110&color=0:0b0d12,55:161b2b,100:2f3d63" alt="" width="100%" />
