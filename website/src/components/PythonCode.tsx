import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { PYTHON_SOURCE, REPO_URL } from "../lib/checker";

const KEYWORDS = new Set([
  "def",
  "return",
  "for",
  "in",
  "if",
  "not",
  "while",
  "True",
  "False",
  "None",
  "try",
  "except",
]);

const BUILTINS = new Set(["len", "print", "input", "list", "str", "int", "bool"]);

const LINES = PYTHON_SOURCE.split("\n");

function renderLineTokens(line: string) {
  const trimmed = line.trimStart();
  if (trimmed.startsWith('"""') || trimmed.startsWith("#")) {
    return <span className="text-[#6d7c9e] italic">{line}</span>;
  }

  const parts = line.split(/("(?:[^"\\]|\\.)*"|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+\b)/g);
  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith('"') && part.endsWith('"')) {
      return (
        <span key={idx} className="text-[#d9c074]">
          {part}
        </span>
      );
    }
    if (KEYWORDS.has(part)) {
      return (
        <span key={idx} className="text-[#8fa3d9] font-medium">
          {part}
        </span>
      );
    }
    if (BUILTINS.has(part)) {
      return (
        <span key={idx} className="text-[#78c6a3]">
          {part}
        </span>
      );
    }
    if (/^\d+$/.test(part)) {
      return (
        <span key={idx} className="text-[#e2b45a]">
          {part}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function PythonCode() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(PYTHON_SOURCE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="surface-panel overflow-hidden rounded-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8fa3d9]/14 bg-[#0a0d14] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="h-2.5 w-2.5 rounded-full bg-[#2f3d63]" aria-hidden="true" />
          <span
            translate="no"
            className="truncate font-mono text-xs font-medium tracking-wide text-[#e8ecf5]"
          >
            password_checker.py
          </span>
          <span className="hidden rounded border border-[#8fa3d9]/18 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#9aa6c2] tabular-nums sm:inline">
            {LINES.length} righe
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="interactive-control inline-flex items-center gap-1.5 rounded-md border border-[#8fa3d9]/22 bg-[#141926] px-2.5 py-1.5 font-mono text-xs text-[#e8ecf5] hover:border-[#8fa3d9]/45 hover:bg-[#1a2234]"
            aria-label="Copia il codice Python negli appunti"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#45c48a]" aria-hidden="true" />
                <span>Copiato</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#8fa3d9]" aria-hidden="true" />
                <span>Copia</span>
              </>
            )}
          </button>

          <a
            href={`${REPO_URL}/blob/main/password_checker.py`}
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-control inline-flex items-center gap-1 rounded-md border border-[#8fa3d9]/22 bg-transparent px-2.5 py-1.5 font-mono text-xs text-[#9aa6c2] hover:border-[#8fa3d9]/45 hover:text-[#e8ecf5]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="code-scroll max-h-[460px] overflow-auto bg-[#080a0f]/80 p-4 sm:p-5">
        <pre className="m-0 font-mono text-[12.5px] leading-6 text-[#cfd7ea]" translate="no">
          <code>
            {LINES.map((line, index) => (
              <div key={index} className="grid grid-cols-[2.5rem_1fr] gap-4 hover:bg-[#8fa3d9]/[0.04]">
                <span className="select-none text-right text-[#4d5873] tabular-nums">
                  {index + 1}
                </span>
                <span className="whitespace-pre">{renderLineTokens(line)}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      <span className="sr-only" aria-live="polite">
        {copied ? "Codice Python copiato negli appunti." : ""}
      </span>
    </div>
  );
}
