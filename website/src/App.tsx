import { type FormEvent, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  CaseUpper,
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  Hash,
  Play,
  RotateCcw,
  Ruler,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  X,
} from "lucide-react";
import { CharMatrix } from "./components/CharMatrix";
import { ContributorsPage } from "./components/ContributorsPage";
import { PythonCode } from "./components/PythonCode";
import {
  type LoopAttempt,
  MIN_LENGTH,
  REPO_URL,
  SAMPLE_PASSWORDS,
  verificaPassword,
} from "./lib/checker";

const CONCEPTS = [
  {
    id: "len",
    icon: Ruler,
    token: "len(s)",
    title: "Lunghezza minima",
    signature: `len(password) >= ${MIN_LENGTH}`,
    description:
      "Confronta il numero totale di caratteri della stringa con la costante MIN_LENGTH. Spazi e simboli vengono conteggiati.",
  },
  {
    id: "isdigit",
    icon: Hash,
    token: "s.isdigit()",
    title: "Presenza di una cifra",
    signature: "if carattere.isdigit(): return True",
    description:
      "Esamina ogni carattere e termina subito con True appena incontra una cifra numerica, evitando iterazioni inutili.",
  },
  {
    id: "isupper",
    icon: CaseUpper,
    token: "s.isupper()",
    title: "Lettera maiuscola",
    signature: "if carattere.isupper(): return True",
    description:
      "Verifica che almeno un carattere appartenga alla classe maiuscola. Si combina con il ciclo while fino a esito positivo.",
  },
] as const;

type RoutePath = "/" | "/contributors";

function getCurrentRoute(): RoutePath {
  if (typeof window === "undefined") return "/";
  const normalized = window.location.pathname.replace(/\/+$/, "") || "/";
  return normalized === "/contributors" ? "/contributors" : "/";
}

const SITE_URL = "https://password-checker.another-horizon.eu";

const ROUTE_SEO: Record<
  RoutePath,
  { title: string; description: string; canonical: string }
> = {
  "/": {
    title: "PasswordChecker — Validatore Password Python Interattivo",
    description:
      "Verifica in tempo reale se una password rispetta i criteri minimi (almeno 8 caratteri, un numero e una lettera maiuscola) con simulazione del ciclo while Python e codice sorgente commentato.",
    canonical: `${SITE_URL}/`,
  },
  "/contributors": {
    title: "Contributors — PasswordChecker",
    description:
      "Elenco aggiornato dei contributor del repository Leo-Galli/PasswordChecker recuperato in tempo reale da GitHub API.",
    canonical: `${SITE_URL}/contributors`,
  },
};

function setMetaContent(selector: string, attribute: string, value: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute(attribute, value);
  }
}

export function App() {
  const [route, setRoute] = useState<RoutePath>(getCurrentRoute);
  const [password, setPassword] = useState("");
  const [revealed, setRevealed] = useState(true);
  const [attempts, setAttempts] = useState<LoopAttempt[]>([]);
  const [loopDone, setLoopDone] = useState(false);
  const nextIdRef = useRef(1);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handlePopState() {
      setRoute(getCurrentRoute());
    }
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const seo = ROUTE_SEO[route];
    document.title = seo.title;
    setMetaContent('meta[name="description"]', "content", seo.description);
    setMetaContent('link[rel="canonical"]', "href", seo.canonical);
    setMetaContent('link[rel="alternate"][hreflang="it"]', "href", seo.canonical);
    setMetaContent('link[rel="alternate"][hreflang="x-default"]', "href", seo.canonical);
    setMetaContent('meta[property="og:title"]', "content", seo.title);
    setMetaContent('meta[property="og:description"]', "content", seo.description);
    setMetaContent('meta[property="og:url"]', "content", seo.canonical);
    setMetaContent('meta[name="twitter:title"]', "content", seo.title);
    setMetaContent('meta[name="twitter:description"]', "content", seo.description);
  }, [route]);

  function navigateTo(nextRoute: RoutePath, hash?: string) {
    const targetUrl = hash ? `${nextRoute}#${hash}` : nextRoute;
    if (window.location.pathname !== nextRoute || (hash && window.location.hash !== `#${hash}`)) {
      window.history.pushState({}, "", targetUrl);
    }
    setRoute(nextRoute);

    if (hash) {
      window.requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  const result = verificaPassword(password);
  const passedCount =
    (result.hasMinLength ? 1 : 0) +
    (result.hasDigit ? 1 : 0) +
    (result.hasUpper ? 1 : 0);

  const rules = [
    {
      id: "length",
      passed: result.hasMinLength,
      label: `Almeno ${MIN_LENGTH} caratteri`,
      method: "len(s)",
      metric: `${password.length}/${MIN_LENGTH}`,
      accent: "indigo" as const,
    },
    {
      id: "digit",
      passed: result.hasDigit,
      label: "Almeno un numero",
      method: "s.isdigit()",
      metric: `${result.digitCount}`,
      accent: "brass" as const,
    },
    {
      id: "upper",
      passed: result.hasUpper,
      label: "Almeno una maiuscola",
      method: "s.isupper()",
      metric: `${result.upperCount}`,
      accent: "indigo" as const,
    },
  ];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loopDone) {
      return;
    }

    const masked = revealed ? password : "•".repeat(password.length);
    const attempt: LoopAttempt = {
      id: nextIdRef.current++,
      masked,
      length: password.length,
      errors: result.errors,
      isValid: result.isValid,
    };

    setAttempts((prev) => [...prev, attempt]);
    if (result.isValid) {
      setLoopDone(true);
    } else {
      inputRef.current?.focus();
    }
  }

  function handleSampleClick(sampleValue: string) {
    setPassword(sampleValue);
    if (loopDone) {
      setLoopDone(false);
      setAttempts([]);
    }
    inputRef.current?.focus();
  }

  function handleResetSession() {
    setAttempts([]);
    setLoopDone(false);
    setPassword("");
    inputRef.current?.focus();
  }

  const statusText =
    password.length === 0
      ? "In attesa di input…"
      : result.isValid
        ? "Password valida: tutti i criteri soddisfatti."
        : `Password non valida: ${result.errors.length} ${result.errors.length === 1 ? "criterio mancante" : "criteri mancanti"}.`;

  return (
    <div className="min-h-svh flex flex-col">
      <a
        href={route === "/contributors" ? "#contributors" : "#validatore"}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#141926] focus:px-4 focus:py-2 focus:text-sm focus:text-[#e8ecf5] focus:ring-2 focus:ring-[#8fa3d9]"
      >
        Vai al contenuto principale
      </a>

      <header className="sticky top-0 z-40 border-b border-[#8fa3d9]/12 bg-[#080a0f]/82 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              navigateTo("/");
            }}
            className="interactive-control inline-flex items-center gap-2.5 rounded-md py-1 text-[#e8ecf5] hover:opacity-90"
            translate="no"
          >
            <img
              src="/favicon.svg"
              alt=""
              width={26}
              height={26}
              className="h-[26px] w-[26px] shrink-0"
            />
            <span className="font-['Bricolage_Grotesque'] text-base font-semibold tracking-tight">
              PasswordChecker
            </span>
          </a>

          <nav aria-label="Navigazione principale" className="flex items-center gap-1 sm:gap-2">
            <a
              href="/#validatore"
              onClick={(event) => {
                event.preventDefault();
                navigateTo("/", "validatore");
              }}
              className={`interactive-control rounded-md px-2.5 py-1.5 text-sm ${
                route === "/"
                  ? "text-[#e8ecf5] hover:bg-[#141926]"
                  : "text-[#9aa6c2] hover:bg-[#141926] hover:text-[#e8ecf5]"
              }`}
            >
              Validatore
            </a>
            <a
              href="/#concetti"
              onClick={(event) => {
                event.preventDefault();
                navigateTo("/", "concetti");
              }}
              className="interactive-control hidden rounded-md px-2.5 py-1.5 text-sm text-[#9aa6c2] hover:bg-[#141926] hover:text-[#e8ecf5] sm:inline-block"
            >
              Logica
            </a>
            <a
              href="/#sorgente"
              onClick={(event) => {
                event.preventDefault();
                navigateTo("/", "sorgente");
              }}
              className="interactive-control hidden rounded-md px-2.5 py-1.5 text-sm text-[#9aa6c2] hover:bg-[#141926] hover:text-[#e8ecf5] sm:inline-block"
            >
              Codice
            </a>
            <a
              href="/contributors"
              onClick={(event) => {
                event.preventDefault();
                navigateTo("/contributors");
              }}
              aria-current={route === "/contributors" ? "page" : undefined}
              className={`interactive-control rounded-md px-2.5 py-1.5 text-sm ${
                route === "/contributors"
                  ? "bg-[#141926] text-[#e8ecf5]"
                  : "text-[#9aa6c2] hover:bg-[#141926] hover:text-[#e8ecf5]"
              }`}
            >
              Contributors
            </a>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-control ml-1 inline-flex items-center gap-1 rounded-md border border-[#8fa3d9]/22 bg-[#0e121b] px-3 py-1.5 font-mono text-xs text-[#e8ecf5] hover:border-[#8fa3d9]/45 hover:bg-[#141926]"
            >
              <span>Repo</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {route === "/contributors" ? (
          <ContributorsPage onNavigateHome={() => navigateTo("/")} />
        ) : (
        <>
        <section
          id="validatore"
          className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16"
        >
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left column: editorial intro & quick examples */}
            <div className="reveal-1 space-y-6 lg:col-span-5 lg:pt-4">
              <h1 className="text-4xl font-semibold leading-[1.06] tracking-[-0.025em] text-[#e8ecf5] sm:text-5xl">
                Verifica ogni carattere prima del via.
              </h1>

              <p className="max-w-md text-[15.5px] leading-relaxed text-[#9aa6c2]">
                Trasposizione interattiva di <code className="text-[#dce4f8]" translate="no">password_checker.py</code>:
                controlla lunghezza minima, cifra numerica e lettera maiuscola e simula in diretta
                il ciclo <code className="text-[#dce4f8]" translate="no">while True</code>.
              </p>

              <div className="space-y-2.5 pt-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#667391]">
                  Casi di prova rapidi
                </p>
                <div className="flex flex-wrap gap-2">
                  {SAMPLE_PASSWORDS.map((sample) => {
                    const active = password === sample.value;
                    return (
                      <button
                        key={sample.value}
                        type="button"
                        onClick={() => handleSampleClick(sample.value)}
                        className={`interactive-control rounded-md border px-2.5 py-1.5 font-mono text-xs ${
                          active
                            ? "border-[#8fa3d9]/60 bg-[#2f3d63]/45 text-[#e8ecf5]"
                            : "border-[#8fa3d9]/18 bg-[#0e121b] text-[#9aa6c2] hover:border-[#8fa3d9]/38 hover:text-[#e8ecf5]"
                        }`}
                      >
                        {sample.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <dl className="grid grid-cols-3 gap-4 border-t border-[#8fa3d9]/14 pt-6">
                <div>
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#667391]">
                    Minimo
                  </dt>
                  <dd className="mt-1 font-mono text-xl font-medium text-[#e8ecf5] tabular-nums">
                    {MIN_LENGTH}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#667391]">
                    Criteri
                  </dt>
                  <dd className="mt-1 font-mono text-xl font-medium text-[#e8ecf5] tabular-nums">
                    {passedCount}/3
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#667391]">
                    Tentativi
                  </dt>
                  <dd className="mt-1 font-mono text-xl font-medium text-[#e8ecf5] tabular-nums">
                    {attempts.length}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right column: live password workbench */}
            <div className="reveal-2 lg:col-span-7">
              <div className="surface-panel rounded-xl p-5 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.85)] sm:p-7">
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="password-input"
                        className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#9aa6c2]"
                      >
                        Inserisci una password
                      </label>
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-medium ${
                          password.length === 0
                            ? "text-[#667391]"
                            : result.isValid
                              ? "text-[#45c48a]"
                              : "text-[#e06c75]"
                        }`}
                      >
                        {password.length === 0 ? null : result.isValid ? (
                          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {password.length === 0
                          ? "Pronto"
                          : result.isValid
                            ? "Valida"
                            : "Non valida"}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 rounded-lg border border-[#8fa3d9]/22 bg-[#080a0f] px-3 py-1 focus-within:border-[#8fa3d9]/60 focus-within:ring-2 focus-within:ring-[#8fa3d9]/20">
                      <input
                        ref={inputRef}
                        id="password-input"
                        name="password"
                        type={revealed ? "text" : "password"}
                        value={password}
                        onChange={(event) => {
                          setPassword(event.target.value);
                          if (loopDone) {
                            setLoopDone(false);
                          }
                        }}
                        autoComplete="off"
                        spellCheck={false}
                        placeholder="Es. Password1…"
                        aria-describedby="validation-status"
                        className="min-w-0 flex-1 bg-transparent py-2.5 font-mono text-[15px] text-[#e8ecf5] placeholder:text-[#4d5873] focus:outline-none"
                      />

                      {password.length > 0 ? (
                        <button
                          type="button"
                          onClick={() => {
                            setPassword("");
                            inputRef.current?.focus();
                          }}
                          aria-label="Svuota il campo password"
                          className="interactive-control rounded-md p-1.5 text-[#667391] hover:bg-[#141926] hover:text-[#e8ecf5]"
                        >
                          <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                      ) : null}

                      <button
                        type="button"
                        onClick={() => setRevealed((prev) => !prev)}
                        aria-label={revealed ? "Nascondi password" : "Mostra password"}
                        aria-pressed={revealed}
                        className="interactive-control rounded-md p-1.5 text-[#9aa6c2] hover:bg-[#141926] hover:text-[#e8ecf5]"
                      >
                        {revealed ? (
                          <EyeOff className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Three-segment rule progress bar */}
                  <div className="space-y-2.5">
                    <div className="grid grid-cols-3 gap-2" aria-hidden="true">
                      {rules.map((rule) => (
                        <div
                          key={rule.id}
                          className="h-1.5 overflow-hidden rounded-full bg-[#1a2030]"
                        >
                          <div
                            className={`h-full origin-left rounded-full transition-[transform,background-color] duration-200 ${
                              rule.passed
                                ? result.isValid
                                  ? "scale-x-100 bg-[#45c48a]"
                                  : "scale-x-100 bg-[#c9a227]"
                                : "scale-x-0 bg-[#8fa3d9]"
                            }`}
                          />
                        </div>
                      ))}
                    </div>

                    <ul className="divide-y divide-[#8fa3d9]/12 rounded-lg border border-[#8fa3d9]/14 bg-[#0a0d14]">
                      {rules.map((rule) => (
                        <li
                          key={rule.id}
                          className="flex items-center justify-between gap-3 px-3.5 py-2.5"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            {rule.passed ? (
                              <CheckCircle2
                                className="h-4 w-4 shrink-0 text-[#45c48a]"
                                aria-hidden="true"
                              />
                            ) : (
                              <Circle
                                className="h-4 w-4 shrink-0 text-[#4d5873]"
                                aria-hidden="true"
                              />
                            )}
                            <span
                              className={`truncate text-sm ${
                                rule.passed ? "text-[#e8ecf5]" : "text-[#9aa6c2]"
                              }`}
                            >
                              {rule.label}
                            </span>
                          </div>

                          <div className="flex shrink-0 items-center gap-2.5 font-mono text-xs">
                            <code
                              translate="no"
                              className={`hidden sm:inline ${
                                rule.accent === "brass"
                                  ? "text-[#c9a227]"
                                  : "text-[#8fa3d9]"
                              }`}
                            >
                              {rule.method}
                            </code>
                            <span
                              className={`min-w-[2.6rem] text-right tabular-nums ${
                                rule.passed ? "text-[#45c48a]" : "text-[#667391]"
                              }`}
                            >
                              {rule.metric}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Character classification grid */}
                  <CharMatrix value={password} revealed={revealed} />

                  {/* Submit & feedback */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#8fa3d9]/12 pt-5">
                    <p
                      id="validation-status"
                      aria-live="polite"
                      className="text-xs text-[#9aa6c2]"
                    >
                      {statusText}
                    </p>

                    <div className="flex items-center gap-2">
                      {attempts.length > 0 ? (
                        <button
                          type="button"
                          onClick={handleResetSession}
                          className="interactive-control inline-flex items-center gap-1.5 rounded-md border border-[#8fa3d9]/22 bg-transparent px-3 py-2 font-mono text-xs text-[#9aa6c2] hover:border-[#8fa3d9]/45 hover:text-[#e8ecf5]"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Resetta</span>
                        </button>
                      ) : null}

                      <button
                        type="submit"
                        disabled={loopDone}
                        className="interactive-control inline-flex items-center gap-2 rounded-md border border-[#8fa3d9]/40 bg-[#2f3d63] px-4 py-2 font-mono text-xs font-medium text-[#f4f7fc] hover:bg-[#3a4b78] disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{loopDone ? "Ciclo terminato" : "Invia nel ciclo while"}</span>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Interactive terminal simulator log */}
          <div className="reveal-3 mt-8">
            <div className="surface-panel overflow-hidden rounded-xl">
              <div className="flex items-center justify-between gap-3 border-b border-[#8fa3d9]/14 bg-[#0a0d14] px-4 py-2.5 sm:px-5">
                <div className="flex items-center gap-2 font-mono text-xs text-[#9aa6c2]">
                  <Terminal className="h-3.5 w-3.5 text-[#8fa3d9]" aria-hidden="true" />
                  <span>Simulatore stdout — chiedi_password()</span>
                </div>
                <span className="font-mono text-[11px] text-[#667391] tabular-nums">
                  {loopDone
                    ? "stato: uscito dal ciclo"
                    : attempts.length === 0
                      ? "stato: in attesa"
                      : `stato: iterazione ${attempts.length}`}
                </span>
              </div>

              <div
                className="code-scroll max-h-60 overflow-auto bg-[#080a0f]/80 px-4 py-4 font-mono text-[12.5px] leading-relaxed sm:px-5"
                aria-live="polite"
              >
                <p className="text-[#9aa6c2]">
                  Criteri password: almeno {MIN_LENGTH} caratteri, almeno un numero, almeno una
                  maiuscola.
                </p>

                {attempts.length === 0 ? (
                  <p className="mt-2 text-[#4d5873]">
                    Premi &ldquo;Invia nel ciclo while&rdquo; per registrare un tentativo e vedere
                    l&rsquo;output del programma.
                  </p>
                ) : (
                  <div className="mt-3 space-y-3">
                    {attempts.map((attempt) => (
                      <div key={attempt.id} className="space-y-1">
                        <p className="text-[#e8ecf5] break-all">
                          <span className="text-[#667391]">[{attempt.id}] </span>
                          Inserisci una password:{" "}
                          <span className="text-[#8fa3d9]">
                            {attempt.masked || "(vuota)"}
                          </span>
                        </p>
                        {attempt.isValid ? (
                          <p className="text-[#45c48a]">
                            Password valida! Impostazione completata.
                          </p>
                        ) : (
                          <div className="text-[#e06c75]">
                            <p>Password non valida:</p>
                            {attempt.errors.map((err) => (
                              <p key={err} className="pl-3">
                                - {err}
                              </p>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="hairline-divider" aria-hidden="true" />
        </div>

        {/* Architecture / 3 Python concepts */}
        <section id="concetti" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8fa3d9]">
                Logica di verifica
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-[#e8ecf5] sm:text-3xl">
                Tre regole, zero dipendenze esterne.
              </h2>
            </div>
            <a
              href={`${REPO_URL}/blob/main/FUNZIONAMENTO.md`}
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-control inline-flex w-fit items-center gap-1.5 font-mono text-xs text-[#9aa6c2] hover:text-[#e8ecf5]"
            >
              <span>Leggi FUNZIONAMENTO.md</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {CONCEPTS.map((concept) => {
              const Icon = concept.icon;
              return (
                <article
                  key={concept.id}
                  className="surface-panel flex flex-col rounded-xl p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#8fa3d9]/22 bg-[#141926] text-[#8fa3d9]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <code
                      translate="no"
                      className="rounded border border-[#c9a227]/30 bg-[#c9a227]/10 px-2 py-0.5 font-mono text-[11px] text-[#e6cf84]"
                    >
                      {concept.token}
                    </code>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-[#e8ecf5]">
                    {concept.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#9aa6c2]">
                    {concept.description}
                  </p>
                  <code
                    translate="no"
                    className="mt-5 block overflow-x-auto rounded-md border border-[#8fa3d9]/14 bg-[#080a0f] px-3 py-2 font-mono text-[11.5px] text-[#dce4f8]"
                  >
                    {concept.signature}
                  </code>
                </article>
              );
            })}
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="hairline-divider" aria-hidden="true" />
        </div>

        {/* Source code viewer */}
        <section id="sorgente" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="mb-8 space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8fa3d9]">
              Codice sorgente
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-[#e8ecf5] sm:text-3xl">
              Semplice da leggere, verificato in CI.
            </h2>
          </div>

          <PythonCode />
        </section>
        </>
        )}
      </main>

      <footer className="bg-[#080a0f]/90">
        <div className="hairline-divider" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-3 sm:col-span-2">
              <a
                href="/"
                onClick={(event) => {
                  event.preventDefault();
                  navigateTo("/");
                }}
                className="interactive-control inline-flex items-center gap-2.5 rounded-md text-[#e8ecf5] hover:opacity-90"
                translate="no"
              >
                <img
                  src="/favicon.svg"
                  alt=""
                  width={24}
                  height={24}
                  className="h-6 w-6 shrink-0"
                />
                <span className="font-['Bricolage_Grotesque'] text-base font-semibold tracking-tight">
                  PasswordChecker
                </span>
              </a>
              <p className="max-w-sm text-sm leading-relaxed text-[#9aa6c2]">
                Validatore di password con ciclo{" "}
                <code className="text-[#dce4f8]" translate="no">
                  while
                </code>{" "}
                e metodi stringa nativi di Python, accompagnato da interfaccia web
                interattiva.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#8fa3d9]">
                Progetto
              </h2>
              <ul className="space-y-2 text-sm text-[#9aa6c2]">
                <li>
                  <a
                    href="/#validatore"
                    onClick={(event) => {
                      event.preventDefault();
                      navigateTo("/", "validatore");
                    }}
                    className="interactive-control hover:text-[#e8ecf5]"
                  >
                    Validatore
                  </a>
                </li>
                <li>
                  <a
                    href="/#concetti"
                    onClick={(event) => {
                      event.preventDefault();
                      navigateTo("/", "concetti");
                    }}
                    className="interactive-control hover:text-[#e8ecf5]"
                  >
                    Logica
                  </a>
                </li>
                <li>
                  <a
                    href="/#sorgente"
                    onClick={(event) => {
                      event.preventDefault();
                      navigateTo("/", "sorgente");
                    }}
                    className="interactive-control hover:text-[#e8ecf5]"
                  >
                    Codice Sorgente
                  </a>
                </li>
                <li>
                  <a
                    href="/contributors"
                    onClick={(event) => {
                      event.preventDefault();
                      navigateTo("/contributors");
                    }}
                    className="interactive-control hover:text-[#e8ecf5]"
                  >
                    Contributors
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#8fa3d9]">
                Risorse
              </h2>
              <ul className="space-y-2 text-sm text-[#9aa6c2]">
                <li>
                  <a
                    href={`${REPO_URL}/blob/main/FUNZIONAMENTO.md`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="interactive-control inline-flex items-center gap-1 hover:text-[#e8ecf5]"
                  >
                    <span>Funzionamento</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#667391]" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={`${REPO_URL}/actions/workflows/ci.yml`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="interactive-control inline-flex items-center gap-1 hover:text-[#e8ecf5]"
                  >
                    <span>CI Checks</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#667391]" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={`${REPO_URL}/blob/main/LICENSE`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="interactive-control inline-flex items-center gap-1 hover:text-[#e8ecf5]"
                  >
                    <span>Licenza MIT</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#667391]" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="interactive-control inline-flex items-center gap-1 hover:text-[#e8ecf5]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#667391]" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#8fa3d9]/12 pt-6 font-mono text-xs text-[#667391] sm:flex-row sm:items-center">
            <p>
              <span className="text-[#9aa6c2]" translate="no">
                Leo-Galli/PasswordChecker
              </span>{" "}
              — Licenza MIT
            </p>
            <p>Ogni controllo una funzione, ogni errore un messaggio chiaro.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
export default App;
