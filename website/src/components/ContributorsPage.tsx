import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  GitCommitHorizontal,
  RefreshCw,
  Users,
} from "lucide-react";
import { REPO_URL } from "../lib/checker";

interface GitHubContributor {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
  contributions: number;
  type: string;
}

type FetchState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; data: GitHubContributor[] };

const CONTRIBUTORS_API =
  "https://api.github.com/repos/Leo-Galli/PasswordChecker/contributors";
const OWNER_LOGIN = "leo-galli";
const numberFormatter = new Intl.NumberFormat("it-IT");

interface ContributorsPageProps {
  onNavigateHome: () => void;
}

export function ContributorsPage({ onNavigateHome }: ContributorsPageProps) {
  const [state, setState] = useState<FetchState>({ status: "loading" });

  const loadContributors = useCallback(async (signal?: AbortSignal) => {
    setState({ status: "loading" });
    try {
      const response = await fetch(CONTRIBUTORS_API, {
        headers: {
          Accept: "application/vnd.github+json",
        },
        signal,
      });

      if (!response.ok) {
        if (response.status === 403) {
          throw new Error(
            "Limite temporaneo delle richieste GitHub raggiunto. Riprova tra qualche minuto oppure apri la pagina su GitHub."
          );
        }
        throw new Error(
          `Impossibile caricare i contributor (stato HTTP ${response.status}).`
        );
      }

      const payload: unknown = await response.json();
      if (!Array.isArray(payload)) {
        throw new Error("Risposta non valida ricevuta da GitHub.");
      }

      const valid = payload.filter(
        (item): item is GitHubContributor =>
          typeof item === "object" &&
          item !== null &&
          typeof (item as GitHubContributor).id === "number" &&
          typeof (item as GitHubContributor).login === "string" &&
          typeof (item as GitHubContributor).avatar_url === "string" &&
          typeof (item as GitHubContributor).html_url === "string" &&
          typeof (item as GitHubContributor).contributions === "number"
      );

      setState({ status: "success", data: valid });
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }
      const message =
        error instanceof Error
          ? error.message
          : "Errore di rete durante il recupero dei dati da GitHub.";
      setState({ status: "error", message });
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadContributors(controller.signal);
    return () => controller.abort();
  }, [loadContributors]);

  const totalContributions =
    state.status === "success"
      ? state.data.reduce((sum, item) => sum + item.contributions, 0)
      : 0;

  return (
    <section
      id="contributors"
      aria-labelledby="contributors-heading"
      className="mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 sm:pb-24 sm:pt-16"
    >
      <div className="reveal-1 space-y-6">
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            onNavigateHome();
          }}
          className="interactive-control inline-flex items-center gap-1.5 rounded-md font-mono text-xs text-[#9aa6c2] hover:text-[#e8ecf5]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Torna al validatore</span>
        </a>

        <div className="flex flex-col justify-between gap-6 border-b border-[#8fa3d9]/14 pb-8 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8fa3d9]">
              Dati live da GitHub API
            </p>
            <h1
              id="contributors-heading"
              className="text-4xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#e8ecf5] sm:text-5xl"
            >
              Contributors
            </h1>
            <p className="max-w-xl text-[15px] leading-relaxed text-[#9aa6c2]">
              Elenco aggiornato direttamente dal repository{" "}
              <code className="text-[#dce4f8]" translate="no">
                Leo-Galli/PasswordChecker
              </code>
              .
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void loadContributors()}
              disabled={state.status === "loading"}
              className="interactive-control inline-flex items-center gap-1.5 rounded-md border border-[#8fa3d9]/22 bg-[#0e121b] px-3 py-2 font-mono text-xs text-[#e8ecf5] hover:border-[#8fa3d9]/45 hover:bg-[#141926] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${
                  state.status === "loading" ? "animate-spin" : ""
                }`}
                aria-hidden="true"
              />
              <span>Aggiorna</span>
            </button>

            <a
              href={`${REPO_URL}/graphs/contributors`}
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-control inline-flex items-center gap-1.5 rounded-md border border-[#8fa3d9]/40 bg-[#2f3d63] px-3 py-2 font-mono text-xs text-[#f4f7fc] hover:bg-[#3a4b78]"
            >
              <span>Vedi su GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Summary metrics when loaded */}
      {state.status === "success" ? (
        <dl className="reveal-2 mt-8 grid grid-cols-2 gap-4 sm:max-w-md">
          <div className="surface-panel rounded-xl px-5 py-4">
            <dt className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#667391]">
              <Users className="h-3.5 w-3.5 text-[#8fa3d9]" aria-hidden="true" />
              <span>Persone</span>
            </dt>
            <dd className="mt-1.5 font-mono text-2xl font-medium text-[#e8ecf5] tabular-nums">
              {numberFormatter.format(state.data.length)}
            </dd>
          </div>

          <div className="surface-panel rounded-xl px-5 py-4">
            <dt className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#667391]">
              <GitCommitHorizontal
                className="h-3.5 w-3.5 text-[#c9a227]"
                aria-hidden="true"
              />
              <span>Commit</span>
            </dt>
            <dd className="mt-1.5 font-mono text-2xl font-medium text-[#e8ecf5] tabular-nums">
              {numberFormatter.format(totalContributions)}
            </dd>
          </div>
        </dl>
      ) : null}

      {/* Main dynamic region */}
      <div className="reveal-3 mt-8" aria-live="polite">
        {state.status === "loading" ? (
          <div className="space-y-4">
            <p className="font-mono text-xs text-[#9aa6c2]">
              Caricamento contributor da GitHub…
            </p>
            <div
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              aria-hidden="true"
            >
              {[0, 1, 2].map((skeleton) => (
                <div
                  key={skeleton}
                  className="surface-panel flex items-center gap-4 rounded-xl p-5"
                >
                  <div className="h-14 w-14 shrink-0 rounded-full bg-[#1a2234]" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-28 rounded bg-[#1a2234]" />
                    <div className="h-3 w-20 rounded bg-[#141926]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {state.status === "error" ? (
          <div
            role="alert"
            className="surface-panel flex flex-col items-start gap-4 rounded-xl border-[#e06c75]/35 p-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-[#e06c75]"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="text-sm font-medium text-[#e8ecf5]">
                  Recupero dati non riuscito
                </p>
                <p className="text-sm text-[#9aa6c2]">{state.message}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => void loadContributors()}
              className="interactive-control shrink-0 rounded-md border border-[#8fa3d9]/28 bg-[#141926] px-3.5 py-2 font-mono text-xs text-[#e8ecf5] hover:border-[#8fa3d9]/50"
            >
              Riprova
            </button>
          </div>
        ) : null}

        {state.status === "success" && state.data.length === 0 ? (
          <div className="surface-panel rounded-xl p-6 text-sm text-[#9aa6c2]">
            Nessun contributor restituito al momento da GitHub.
          </div>
        ) : null}

        {state.status === "success" && state.data.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {state.data.map((contributor) => {
              const isOwner = contributor.login.toLowerCase() === OWNER_LOGIN;
              const sharePercent =
                totalContributions > 0
                  ? Math.round((contributor.contributions / totalContributions) * 100)
                  : 0;

              return (
                <li key={contributor.id}>
                  <a
                    href={contributor.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="interactive-control surface-panel group flex h-full flex-col justify-between gap-5 rounded-xl p-5 hover:border-[#8fa3d9]/38 hover:bg-[#141926]/90"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <img
                        src={`${contributor.avatar_url}${
                          contributor.avatar_url.includes("?") ? "&" : "?"
                        }s=112`}
                        alt={`Avatar di ${contributor.login}`}
                        width={56}
                        height={56}
                        loading="lazy"
                        className="h-14 w-14 shrink-0 rounded-full border border-[#8fa3d9]/28 bg-[#080a0f] object-cover"
                      />

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <h2
                            translate="no"
                            className="truncate font-['Bricolage_Grotesque'] text-lg font-semibold text-[#e8ecf5]"
                          >
                            {contributor.login}
                          </h2>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-[#667391] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8fa3d9]"
                            aria-hidden="true"
                          />
                        </div>

                        <p className="mt-1 inline-flex items-center gap-2 font-mono text-[11px] text-[#9aa6c2]">
                          <span
                            className={`rounded border px-1.5 py-0.5 ${
                              isOwner
                                ? "border-[#c9a227]/35 bg-[#c9a227]/12 text-[#e6cf84]"
                                : "border-[#8fa3d9]/22 bg-[#8fa3d9]/10 text-[#8fa3d9]"
                            }`}
                          >
                            {isOwner ? "Maintainer" : "Contributor"}
                          </span>
                          <span className="tabular-nums">{sharePercent}%</span>
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 border-t border-[#8fa3d9]/12 pt-3.5">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="text-[#667391]">Commit</span>
                        <span className="font-medium text-[#e8ecf5] tabular-nums">
                          {numberFormatter.format(contributor.contributions)}
                        </span>
                      </div>
                      <div
                        className="h-1.5 overflow-hidden rounded-full bg-[#1a2030]"
                        aria-hidden="true"
                      >
                        <div
                          className={`h-full rounded-full ${
                            isOwner ? "bg-[#c9a227]" : "bg-[#8fa3d9]"
                          }`}
                          style={{ width: `${Math.max(sharePercent, 6)}%` }}
                        />
                      </div>
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
