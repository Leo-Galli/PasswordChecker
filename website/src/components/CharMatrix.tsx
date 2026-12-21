import { classifyChar, MIN_LENGTH } from "../lib/checker";

interface CharMatrixProps {
  value: string;
  revealed: boolean;
}

const KIND_STYLES = {
  upper:
    "border-[#8fa3d9]/50 bg-[#8fa3d9]/14 text-[#dce4f8]",
  digit:
    "border-[#c9a227]/55 bg-[#c9a227]/14 text-[#f2df9f]",
  other:
    "border-[#8fa3d9]/16 bg-[#0a0d14] text-[#9aa6c2]",
} as const;

const KIND_LABEL = {
  upper: "maiuscola",
  digit: "cifra",
  other: "carattere",
} as const;

export function CharMatrix({ value, revealed }: CharMatrixProps) {
  const chars = Array.from(value);
  const slotCount = Math.max(MIN_LENGTH, chars.length);
  const displaySlots = Math.min(slotCount, 28);
  const overflowCount = Math.max(0, chars.length - displaySlots);

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9aa6c2]">
        <span className="font-mono uppercase tracking-[0.14em] text-[#667391]">
          Ispezione caratteri
        </span>
        <div className="flex items-center gap-3.5 text-[11px] font-mono">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-[2px] bg-[#8fa3d9]" aria-hidden="true" />
            isupper()
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-[2px] bg-[#c9a227]" aria-hidden="true" />
            isdigit()
          </span>
        </div>
      </div>

      <div
        className="flex flex-wrap gap-1.5"
        role="list"
        aria-label="Classificazione dei caratteri inseriti"
      >
        {Array.from({ length: displaySlots }).map((_, index) => {
          const ch = chars[index];
          if (ch === undefined) {
            return (
              <div
                key={`empty-${index}`}
                role="listitem"
                aria-label={`Posizione ${index + 1} vuota`}
                className="flex h-9 w-8 items-center justify-center rounded border border-dashed border-[#8fa3d9]/18 bg-[#0a0d14]/60 font-mono text-[11px] text-[#667391]/70 tabular-nums"
              >
                {index + 1}
              </div>
            );
          }

          const kind = classifyChar(ch);
          const visibleGlyph = revealed ? (ch === " " ? "␣" : ch) : "•";

          return (
            <div
              key={`${index}-${kind}`}
              role="listitem"
              title={`Posizione ${index + 1}: ${KIND_LABEL[kind]}`}
              className={`flex h-9 min-w-8 items-center justify-center rounded border px-1.5 font-mono text-sm font-medium ${KIND_STYLES[kind]}`}
            >
              <span aria-hidden="true">{visibleGlyph}</span>
              <span className="sr-only">
                Posizione {index + 1}: {KIND_LABEL[kind]}
              </span>
            </div>
          );
        })}

        {overflowCount > 0 ? (
          <div
            role="listitem"
            className="flex h-9 items-center justify-center rounded border border-[#8fa3d9]/20 bg-[#141926] px-2.5 font-mono text-xs text-[#9aa6c2] tabular-nums"
          >
            +{overflowCount}
          </div>
        ) : null}
      </div>
    </div>
  );
}
