import { frequencyLevelName, type FrequencyChoice, type FrequencyDisplay } from "@/lib/frequency/display";

export function FrequencyLevel({ frequency, compact = false }: { frequency?: FrequencyDisplay; compact?: boolean }) {
  if (!frequency?.level) return null;
  const name = frequencyLevelName(frequency.level, frequency.levels);
  if (!name) return null;
  const label = `${frequency.levelLabel} ${name}`;
  if (compact) {
    return (
      <span role="group" aria-label={label} title={label} className="inline-flex flex-wrap items-baseline gap-x-1 rounded-full bg-primary-soft px-2 py-0.5 text-xs font-semibold text-primary">
        <span className="hidden sm:inline">{frequency.levelLabel}</span>
        <span>{name}</span>
      </span>
    );
  }
  return (
    <p role="group" aria-label={label} className="flex flex-wrap items-baseline gap-x-2 rounded-lg bg-primary-soft px-3 py-2 text-sm font-semibold text-primary">
      <span>{frequency.levelLabel}</span>
      <span>{name}</span>
    </p>
  );
}

export function ChoiceFrequency({ choice }: { choice: FrequencyChoice }) {
  if (!choice.line.trim()) return null;
  return <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{choice.line}</p>;
}

export function FrequencyEvidence({ frequency }: { frequency: FrequencyDisplay }) {
  const statements = Object.entries(frequency.choices)
    .filter(([key, choice]) => (frequency.combination || key === "stem") && choice.line.trim());
  if (!frequency.evidence?.trim() && !statements.length) return null;
  return (
    <section aria-label="頻出度の根拠" className="space-y-2 rounded-xl border border-border bg-card p-3 text-sm leading-relaxed sm:p-4">
      {frequency.evidence && <p>{frequency.evidence}</p>}
      {statements.map(([key, choice]) => (
        <div key={key}>
          {key !== "stem" && <strong>{key}</strong>}
          <ChoiceFrequency choice={choice} />
        </div>
      ))}
    </section>
  );
}
