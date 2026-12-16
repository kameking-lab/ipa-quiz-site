import { combinationStatements, frequencyEvidence, frequencyLevelName, frequencyWindow, type FrequencyChoice, type FrequencyDisplay } from "@/lib/frequency/display";

export function FrequencyLevel({ frequency }: { frequency?: FrequencyDisplay }) {
  if (!frequency?.level) return null;
  const { level, levels } = frequency;
  const name = frequencyLevelName(level, levels);
  if (!name) return null;
  const label = `この資格での頻出レベル ${level}／${levels} ${name}`;
  return (
    <p role="group" aria-label={label} className="flex flex-wrap items-baseline gap-x-2 rounded-lg bg-primary-soft px-3 py-2 text-sm font-semibold text-primary">
      <span>この資格での頻出レベル</span>
      <span className="tabular-nums">{level}／{levels}</span>
      <span>{name}</span>
      <span aria-hidden="true" className="whitespace-nowrap tracking-wide">{"●".repeat(level)}{"○".repeat(levels - level)}</span>
    </p>
  );
}

export function ChoiceFrequency({ choice, years }: { choice: FrequencyChoice; years: number }) {
  const count = choice.flip ? `同じ判断が${choice.judgments}回・正誤の入れ替えあり`
    : choice.same === 1 ? `${frequencyWindow(years)}で1回` : `同じ記述が${choice.same}回`;
  const truth = choice.truth ? [choice.truth.yes ? `○${choice.truth.yes}回` : "", choice.truth.no ? `×${choice.truth.no}回` : ""].filter(Boolean).join("・") : "";
  return (
    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
      {count}{truth && <> <span role="group" className="whitespace-nowrap" aria-label={`記述の正誤 ${truth}`}>{truth}</span></>}
    </p>
  );
}

export function FrequencyEvidence({ frequency, prompt }: { frequency: FrequencyDisplay; prompt: string }) {
  const statements = frequency.combination ? combinationStatements(prompt) : null;
  return (
    <section aria-label="頻出度の根拠" className="space-y-2 rounded-xl border border-border bg-card p-3 text-sm leading-relaxed sm:p-4">
      <p><strong className="font-semibold">{frequency.topic}</strong></p>
      <p>{frequencyEvidence(frequency)}</p>
      <details>
        <summary className="study-focus min-h-11 cursor-pointer py-3 font-medium text-primary">出題された年度を見る</summary>
        <dl className="space-y-2">
          <div><dt className="font-medium">収録期間</dt><dd>{frequency.period}（{frequencyWindow(frequency.years)}）</dd></div>
          <div><dt className="font-medium">主論点の出題回</dt><dd>{frequency.topicSittings.join("、")}</dd></div>
          {frequency.sameSittings.length > 1 && <div><dt className="font-medium">再出題の実施回</dt><dd>{frequency.sameSittings.join("、")}</dd></div>}
          {frequency.bestChoice && <div><dt className="font-medium">選択肢の出題実績</dt><dd><ChoiceFrequency choice={frequency.bestChoice} years={frequency.years} />{frequency.choiceSittings.join("、")}</dd></div>}
        </dl>
        <p className="mt-2 text-muted-foreground">同じ実施回の出題は1回とし、この問題が出た回も含めます。</p>
      </details>
      {statements && Object.keys(frequency.choices).length > 0 && (
        <dl aria-label="組合せの原記述ごとの出題実績" className="space-y-2 border-t border-border pt-2">
          {Object.entries(frequency.choices).map(([key, choice]) => (
            <div key={key}>
              <dt><strong>{key}</strong>{statements.get(key) && <>　{statements.get(key)}</>}</dt>
              <dd><ChoiceFrequency choice={choice} years={frequency.years} /></dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
