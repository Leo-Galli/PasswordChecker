<div align="center">

<a href="https://password-checker.another-horizon.eu"><img src="https://capsule-render.vercel.app/api?type=waving&height=200&color=0:0b0d12,55:161b2b,100:2f3d63&text=PasswordChecker&fontColor=e6e9f2&fontSize=56&fontAlignY=45&animation=twinkling" alt="PasswordChecker" width="100%" /></a>

<img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=500&size=16&color=8FA3D9&center=true&vCenter=true&width=560&height=34&duration=2800&pause=1200&lines=Controlla.+Valida.+Proteggi.;Almeno+8+caratteri+minimi;Almeno+una+cifra+numerica;Almeno+una+lettera+maiuscola" alt="Controlla. Valida. Proteggi." />

<p>
  <a href="https://github.com/Leo-Galli/PasswordChecker/blob/main/password_checker.py"><img src="https://skillicons.dev/icons?i=py&theme=dark" width="44" height="44" alt="Python" /></a>&nbsp;
  <a href="https://password-checker.another-horizon.eu"><img src="https://skillicons.dev/icons?i=react,ts,vite,tailwind&theme=dark" height="44" alt="Website" /></a>&nbsp;
  <a href="https://github.com/Leo-Galli/PasswordChecker/actions"><img src="https://skillicons.dev/icons?i=githubactions&theme=dark" width="44" height="44" alt="CI" /></a>&nbsp;
  <a href="https://github.com/Leo-Galli/PasswordChecker"><img src="https://skillicons.dev/icons?i=github&theme=dark" width="44" height="44" alt="GitHub" /></a>
</p>

<p>
  <a href="https://github.com/Leo-Galli/PasswordChecker/actions/workflows/ci.yml"><img src="https://github.com/Leo-Galli/PasswordChecker/actions/workflows/ci.yml/badge.svg" alt="CI Checks" /></a>
</p>

</div>

<br/>

PasswordChecker è un programma Python da riga di comando che chiede all'utente di inserire una password e ripete la richiesta tramite un ciclo `while` finché non soddisfa tutti i criteri di validità richiesti. Nessuna dipendenza esterna nello script Python: solo libreria standard. È disponibile online su **[password-checker.another-horizon.eu](https://password-checker.another-horizon.eu)** e documentato nel dettaglio in [FUNZIONAMENTO.md](https://github.com/Leo-Galli/PasswordChecker/blob/main/FUNZIONAMENTO.md).

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=REQUISITI" alt="Requisiti" /></p>

| Regola | Verifica | Metodo Python |
|---|---|---|
| Lunghezza minima | Almeno 8 caratteri | `len(s)` |
| Numero | Almeno una cifra (`0-9`) | `s.isdigit()` |
| Maiuscola | Almeno una lettera maiuscola | `s.isupper()` |
| Ripetizione | Richiesta continua finché non è valida | `while True` |

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=CONCETTI+CHIAVE" alt="Concetti chiave" /></p>

- Ciclo `while`: utile quando non si conosce a priori il numero di tentativi necessari
- `len(s)`: controlla che la password raggiunga la lunghezza minima di 8 caratteri
- `s.isdigit()`: verifica se un carattere della stringa è una cifra numerica
- `s.isupper()`: verifica se un carattere della stringa è una lettera maiuscola
- Modularità: ogni criterio è isolato in una funzione dedicata e documentata

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=STRUTTURA" alt="Struttura" /></p>

| Percorso / Funzione | Ruolo |
|---|---|
| [password_checker.py](https://github.com/Leo-Galli/PasswordChecker/blob/main/password_checker.py) | Script principale con validazione e ciclo interattivo |
| [FUNZIONAMENTO.md](https://github.com/Leo-Galli/PasswordChecker/blob/main/FUNZIONAMENTO.md) | Spiegazione dettagliata dello script Python e del ciclo `while` |
| [.github/workflows/ci.yml](https://github.com/Leo-Galli/PasswordChecker/blob/main/.github/workflows/ci.yml) | Controlli automatici CI per Python e build website |
| [website/](https://github.com/Leo-Galli/PasswordChecker/tree/main/website) | Web app interattiva pubblicata su [password-checker.another-horizon.eu](https://password-checker.another-horizon.eu) |
| `ha_lunghezza_minima(password)` | Verifica `len(password) >= MIN_LENGTH` |
| `contiene_numero(password)` | Verifica presenza di almeno una cifra con `isdigit()` |
| `contiene_maiuscola(password)` | Verifica presenza di almeno una maiuscola con `isupper()` |
| `verifica_password(password)` | Restituisce la lista dei criteri non soddisfatti |
| `chiedi_password()` | Ciclo `while` che ripete l'input finché la password è valida |
| `main()` | Avvia il programma e gestisce `KeyboardInterrupt` / `EOFError` |

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=MANUALI+DI+RIFERIMENTO" alt="Manuali di riferimento" /></p>

| Argomento della traccia | Documentazione ufficiale |
|---|---|
| Ciclo `while` | [Python Docs — The `while` statement](https://docs.python.org/3/reference/compound_stmts.html#while) |
| Lunghezza stringa `len(s)` | [Python Docs — Built-in Functions: `len()`](https://docs.python.org/3/library/functions.html#len) |
| Verifica iterabile `any()` | [Python Docs — Built-in Functions: `any()`](https://docs.python.org/3/library/functions.html#any) |
| Cifre numeriche `s.isdigit()` | [Python Docs — String Methods: `str.isdigit()`](https://docs.python.org/3/library/stdtypes.html#str.isdigit) |
| Lettere maiuscole `s.isupper()` | [Python Docs — String Methods: `str.isupper()`](https://docs.python.org/3/library/stdtypes.html#str.isupper) |
| Input da tastiera `input()` | [Python Docs — Built-in Functions: `input()`](https://docs.python.org/3/library/functions.html#input) |
| Stampa a schermo `print()` | [Python Docs — Built-in Functions: `print()`](https://docs.python.org/3/library/functions.html#print) |
| Gestione `EOFError` e `KeyboardInterrupt` | [Python Docs — Built-in Exceptions](https://docs.python.org/3/library/exceptions.html#EOFError) |
| Stringhe e basi di Python | [Python Tutorial — Text](https://docs.python.org/3/tutorial/introduction.html#text) |

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=UTILIZZO" alt="Utilizzo" /></p>

Demo online: **[https://password-checker.another-horizon.eu](https://password-checker.another-horizon.eu)**

Avvio dello script Python:

```bash
git clone https://github.com/Leo-Galli/PasswordChecker.git
cd PasswordChecker
python password_checker.py
```

Avvio locale del sito web:

```bash
cd website
npm install
npm run dev
```

Esempio di sessione:

```text
Criteri: almeno 8 caratteri, un numero, una maiuscola.
Inserisci una password: ciao
Password non valida: almeno 8 caratteri, almeno un numero, almeno una lettera maiuscola.
Inserisci una password: Password1
Password valida!
```

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center">
  <a href="https://password-checker.another-horizon.eu"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=14&color=F8FAFC&center=true&vCenter=true&width=200&height=40&duration=1&pause=1000000&background=2F3D63&lines=Sito+Web" alt="Sito Web" /></a>&nbsp;
  <a href="https://github.com/Leo-Galli/PasswordChecker/blob/main/FUNZIONAMENTO.md"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=14&color=F8FAFC&center=true&vCenter=true&width=200&height=40&duration=1&pause=1000000&background=5A4A1E&lines=Funzionamento" alt="Funzionamento" /></a>&nbsp;
  <a href="https://github.com/Leo-Galli/PasswordChecker/blob/main/password_checker.py"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=14&color=F8FAFC&center=true&vCenter=true&width=200&height=40&duration=1&pause=1000000&background=1F2A44&lines=Codice+Sorgente" alt="Codice Sorgente" /></a>
</p>

<p align="center"><sub><i>Una password sicura inizia dal controllo giusto: semplice, leggibile, verificata.</i></sub></p>

## Licenza

Il codice è distribuito con licenza MIT. Vedi il file [LICENSE](https://github.com/Leo-Galli/PasswordChecker/blob/main/LICENSE) per i dettagli.

<img src="https://capsule-render.vercel.app/api?type=waving&section=footer&height=110&color=0:0b0d12,55:161b2b,100:2f3d63" alt="" width="100%" />
