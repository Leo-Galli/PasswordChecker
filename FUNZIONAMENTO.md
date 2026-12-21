<div align="center">

<a href="https://github.com/Leo-Galli/PasswordChecker"><img src="https://capsule-render.vercel.app/api?type=waving&height=200&color=0:0b0d12,55:161b2b,100:2f3d63&text=Funzionamento&fontColor=e6e9f2&fontSize=56&fontAlignY=45&animation=twinkling" alt="Funzionamento" width="100%" /></a>

<img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=500&size=16&color=8FA3D9&center=true&vCenter=true&width=560&height=34&duration=2800&pause=1200&lines=Come+funziona+PasswordChecker;Analisi+di+ogni+funzione;Flusso+del+ciclo+while;Esempi+di+esecuzione+reali" alt="Come funziona PasswordChecker" />

<p>
  <a href="https://github.com/Leo-Galli/PasswordChecker/blob/main/password_checker.py"><img src="https://skillicons.dev/icons?i=py&theme=dark" width="44" height="44" alt="Python" /></a>&nbsp;
  <a href="https://github.com/Leo-Galli/PasswordChecker/blob/main/README.md"><img src="https://skillicons.dev/icons?i=markdown&theme=dark" width="44" height="44" alt="Markdown" /></a>&nbsp;
  <a href="https://github.com/Leo-Galli/PasswordChecker/blob/main/.github/workflows/ci.yml"><img src="https://skillicons.dev/icons?i=githubactions&theme=dark" width="44" height="44" alt="CI" /></a>&nbsp;
  <a href="https://github.com/Leo-Galli/PasswordChecker"><img src="https://skillicons.dev/icons?i=github&theme=dark" width="44" height="44" alt="GitHub" /></a>
</p>

</div>

<br/>

Questa guida spiega passo per passo come funziona [password_checker.py](https://github.com/Leo-Galli/PasswordChecker/blob/main/password_checker.py), perché ogni controllo è separato in una funzione semplice e come il ciclo `while` gestisce la ripetizione dell'input fino a ottenere una password valida.

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=FLUSSO+ESECUTIVO" alt="Flusso esecutivo" /></p>

```mermaid
flowchart TD
    A["Avvio: main()"] --> B["Stampa criteri usando MIN_LENGTH"]
    B --> C["chiedi_password()"]
    C --> D["Legge input da tastiera"]
    D --> E["verifica_password(password)"]
    E --> F{"Lista errori vuota?"}
    F -- "No" --> G["Stampa i criteri mancanti"]
    G --> D
    F -- "Si" --> H["Ritorna password valida"]
    H --> I["Stampa conferma e termina"]
```

In caso di interruzione da tastiera (`Ctrl+C`) o fine dello stream di input (`EOF`), `main()` intercetta `KeyboardInterrupt` e `EOFError` e chiude il programma in modo ordinato senza mostrare traceback.

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=FUNZIONI" alt="Funzioni" /></p>

| Funzione | Ingresso | Uscita | Cosa fa |
|---|---|---|---|
| `ha_lunghezza_minima(password, lunghezza_minima=8)` | `str`, `int` | `bool` | Confronta `len(password) >= lunghezza_minima` |
| `contiene_numero(password)` | `str` | `bool` | Scorre ogni carattere e ritorna `True` appena `carattere.isdigit()` è vero |
| `contiene_maiuscola(password)` | `str` | `bool` | Scorre ogni carattere e ritorna `True` appena `carattere.isupper()` è vero |
| `verifica_password(password)` | `str` | `list[str]` | Esegue i 3 controlli e raccoglie tutti gli eventuali errori in una lista |
| `chiedi_password()` | nessun argomento | `str` | Ciclo `while True` che richiede la password finché la lista errori è vuota |
| `main()` | nessun argomento | `None` | Mostra i criteri, gestisce `KeyboardInterrupt`/`EOFError` e conferma il successo |

### Perché una lista di errori

Invece di fermarsi al primo requisito mancante, `verifica_password(password)` li controlla tutti e tre. In questo modo l'utente vede subito ogni regola da rispettare in un unico tentativo, riducendo i cicli inutili.

### Perché uscita anticipata nei cicli `for`

In `contiene_numero` e `contiene_maiuscola`, appena un carattere soddisfa la condizione (`isdigit()` o `isupper()`), la funzione esegue subito `return True`. Non serve scansionare il resto della stringa se il requisito è già soddisfatto.

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=TRACCIA+ESEMPI" alt="Traccia esempi" /></p>

| Input | `len(s) >= 8` | `isdigit()` | `isupper()` | Esito |
|---|---|---|---|---|
| `ciao` | Falso (`4`) | Falso | Falso | Ripete la richiesta (3 errori) |
| `SoloLettere` | Vero (`11`) | Falso | Vero | Ripete la richiesta (1 errore) |
| `senzamaiusc1` | Vero (`12`) | Vero | Falso | Ripete la richiesta (1 errore) |
| `Sic1` | Falso (`4`) | Vero | Vero | Ripete la richiesta (1 errore) |
| `Password1` | Vero (`9`) | Vero | Vero | Accettata, esce dal ciclo `while` |

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=CASI+PARTICOLARI" alt="Casi particolari" /></p>

- **Stringa vuota (`""`)**: `len("")` è `0`, i cicli `for` non iterano e vengono segnalati tutti e tre gli errori.
- **Spazi interni**: non vengono rimossi automaticamente, quindi fanno parte della lunghezza effettiva della password.
- **Caratteri speciali**: sono ammessi e contati in `len(password)`, ma non richiesti dalla traccia.
- **Interruzione da tastiera (`Ctrl+C` / `EOF`)**: gestita in `main()` con messaggio `Operazione annullata.`

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center">
  <a href="https://github.com/Leo-Galli/PasswordChecker/blob/main/README.md"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=14&color=F8FAFC&center=true&vCenter=true&width=220&height=40&duration=1&pause=1000000&background=2F3D63&lines=Torna+al+README" alt="Torna al README" /></a>&nbsp;
  <a href="https://github.com/Leo-Galli/PasswordChecker/blob/main/password_checker.py"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=14&color=F8FAFC&center=true&vCenter=true&width=220&height=40&duration=1&pause=1000000&background=5A4A1E&lines=Codice+Sorgente" alt="Codice Sorgente" /></a>
</p>

<p align="center"><sub><i>Ogni controllo una funzione, ogni errore un messaggio chiaro.</i></sub></p>

<img src="https://capsule-render.vercel.app/api?type=waving&section=footer&height=110&color=0:0b0d12,55:161b2b,100:2f3d63" alt="" width="100%" />
