<div align="center">

<a href="https://github.com/Leo-Galli/PasswordChecker"><img src="https://capsule-render.vercel.app/api?type=waving&height=200&color=0:0b0d12,55:161b2b,100:2f3d63&text=PasswordChecker&fontColor=e6e9f2&fontSize=56&fontAlignY=45&animation=twinkling" alt="PasswordChecker" width="100%" /></a>

<img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=500&size=16&color=8FA3D9&center=true&vCenter=true&width=560&height=34&duration=2800&pause=1200&lines=Controlla.+Valida.+Proteggi.;Almeno+8+caratteri+minimi;Almeno+una+cifra+numerica;Almeno+una+lettera+maiuscola" alt="Controlla. Valida. Proteggi." />

<p>
  <a href="https://github.com/Leo-Galli/PasswordChecker/blob/main/password_checker.py"><img src="https://skillicons.dev/icons?i=py&theme=dark" width="44" height="44" alt="Python" /></a>&nbsp;
  <a href="https://github.com/Leo-Galli/PasswordChecker/tree/main/website"><img src="https://skillicons.dev/icons?i=react,ts,vite,tailwind&theme=dark" height="44" alt="Website" /></a>&nbsp;
  <a href="https://github.com/Leo-Galli/PasswordChecker/actions"><img src="https://skillicons.dev/icons?i=githubactions&theme=dark" width="44" height="44" alt="CI" /></a>&nbsp;
  <a href="https://github.com/Leo-Galli/PasswordChecker"><img src="https://skillicons.dev/icons?i=github&theme=dark" width="44" height="44" alt="GitHub" /></a>
</p>

<p>
  <a href="https://github.com/Leo-Galli/PasswordChecker/actions/workflows/ci.yml"><img src="https://github.com/Leo-Galli/PasswordChecker/actions/workflows/ci.yml/badge.svg" alt="CI Checks" /></a>
</p>

</div>

<br/>

PasswordChecker è un programma Python da riga di comando che chiede all'utente di inserire una password e ripete la richiesta tramite un ciclo `while` finché non soddisfa tutti i criteri di validità richiesti. Nessuna dipendenza esterna nello script Python: solo libreria standard. Il repository include anche la guida [FUNZIONAMENTO.md](https://github.com/Leo-Galli/PasswordChecker/blob/main/FUNZIONAMENTO.md), i controlli automatici CI e un'interfaccia web pronta per Vercel in `website/`.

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
| [FUNZIONAMENTO.md](https://github.com/Leo-Galli/PasswordChecker/blob/main/FUNZIONAMENTO.md) | Spiegazione dettagliata del flusso e delle funzioni |
| [.github/workflows/ci.yml](https://github.com/Leo-Galli/PasswordChecker/blob/main/.github/workflows/ci.yml) | Controlli automatici CI per Python e build del sito |
| [website/](https://github.com/Leo-Galli/PasswordChecker/tree/main/website) | Web app interattiva pronta per il deploy su Vercel |
| `ha_lunghezza_minima(password)` | Verifica `len(password) >= MIN_LENGTH` |
| `contiene_numero(password)` | Verifica presenza di almeno una cifra con `isdigit()` |
| `contiene_maiuscola(password)` | Verifica presenza di almeno una maiuscola con `isupper()` |
| `verifica_password(password)` | Restituisce la lista dei criteri non soddisfatti |
| `chiedi_password()` | Ciclo `while` che ripete l'input finché la password è valida |
| `main()` | Avvia il programma e gestisce `KeyboardInterrupt` / `EOFError` |

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=18&color=8FA3D9&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=UTILIZZO" alt="Utilizzo" /></p>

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
Criteri password: almeno 8 caratteri, almeno un numero, almeno una maiuscola.

Inserisci una password: ciao
Password non valida:
  - deve contenere almeno 8 caratteri
  - deve contenere almeno un numero
  - deve contenere almeno una lettera maiuscola

Inserisci una password: Password1
Password valida! Impostazione completata.
```

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0b0d12,35:8fa3d9,70:c9a227,100:0b0d12" width="100%" alt="" />

<br/>

<p align="center">
  <a href="https://github.com/Leo-Galli/PasswordChecker/blob/main/password_checker.py"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=14&color=F8FAFC&center=true&vCenter=true&width=220&height=40&duration=1&pause=1000000&background=2F3D63&lines=Codice+Sorgente" alt="Codice Sorgente" /></a>&nbsp;
  <a href="https://github.com/Leo-Galli/PasswordChecker/blob/main/FUNZIONAMENTO.md"><img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=700&size=14&color=F8FAFC&center=true&vCenter=true&width=220&height=40&duration=1&pause=1000000&background=5A4A1E&lines=Funzionamento" alt="Funzionamento" /></a>
</p>

<p align="center"><sub><i>Una password sicura inizia dal controllo giusto: semplice, leggibile, verificata.</i></sub></p>

## Licenza

Il codice è distribuito con licenza MIT. Vedi il file [LICENSE](https://github.com/Leo-Galli/PasswordChecker/blob/main/LICENSE) per i dettagli.

<img src="https://capsule-render.vercel.app/api?type=waving&section=footer&height=110&color=0:0b0d12,55:161b2b,100:2f3d63" alt="" width="100%" />
