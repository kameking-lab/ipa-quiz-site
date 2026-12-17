const targets = [10, 30, 60, 85];

interface Cut {
  count: number;
  floor: number;
  gap: number;
}

interface Path {
  cuts: Cut[];
  error: number;
  gap: number;
}

function better(a: Path, b: Path | undefined) {
  if (!b || a.error !== b.error) return !b || a.error < b.error;
  if (a.gap !== b.gap) return a.gap > b.gap;
  const firstDifference = a.cuts.findIndex((cut, i) => cut.count !== b.cuts[i].count);
  return firstDifference >= 0 && a.cuts[firstDifference].count < b.cuts[firstDifference].count;
}

export function frequencyLevels(scores: readonly number[]) {
  const zeroCount = scores.filter(score => score === 0).length;
  const omitZero = 2 * zeroCount >= scores.length;
  const ordered = scores.filter(score => !omitZero || score > 0).sort((a, b) => b - a);
  const total = ordered.length;
  const cuts = ordered.flatMap((floor, i): Cut[] => {
    const gap = floor - ordered[i + 1];
    return gap > 0 ? [{ count: i + 1, floor, gap }] : [];
  });
  const minimum = Math.max(3, Math.ceil(total * 0.05));
  const eligibleBottom = (cut: Cut) => {
    const bottom = total - cut.count;
    return bottom >= minimum && (omitZero || 2 * bottom <= total);
  };
  // Try the largest number of stages first. Each retained boundary must
  // leave a full minimum-sized stage between it and the preceding boundary.
  for (let boundaryCount = Math.min(targets.length, cuts.length); boundaryCount > 0; boundaryCount--) {
    let best: Path | undefined;
    for (let mask = 1; mask < 1 << targets.length; mask++) {
      const selected = targets.filter((_, i) => mask & (1 << i));
      if (selected.length !== boundaryCount) continue;
      const empty: Path = { cuts: [], error: 0, gap: 0 };
      let paths: (Path | undefined)[] = [];
      for (const [index, target] of selected.entries()) {
        let prefix: Path | undefined = index === 0 ? empty : undefined;
        let previousIndex = 0;
        paths = cuts.map(cut => {
          while (previousIndex < cuts.length && cuts[previousIndex].count <= cut.count - minimum) {
            const previous = paths[previousIndex++];
            if (previous && better(previous, prefix)) prefix = previous;
          }
          if (!prefix || cut.count < minimum) return;
          return {
            cuts: [...prefix.cuts, cut],
            error: prefix.error + (100 * cut.count - target * total) ** 2,
            gap: prefix.gap + cut.gap,
          };
        });
      }
      for (const [i, path] of paths.entries()) {
        if (path && eligibleBottom(cuts[i]) && better(path, best)) best = path;
      }
    }
    if (best) {
      const floors = best.cuts.map(cut => cut.floor);
      return { k: boundaryCount + 1, cuts: floors, level: (score: number) => omitZero && score === 0 ? null : 1 + floors.filter(floor => score >= floor).length };
    }
  }
  return { k: 0, cuts: [], level: (_score: number): null => null };
}

export function annualWeight(latest: number, year: number) {
  return year > latest || year < latest - 4 ? 0 : 10 - (latest - year);
}

export function occurrenceWeight(
  runs: readonly number[], weights: readonly number[], uncertain: readonly number[] = [],
  minimumRuns = 2,
) {
  const bySitting = new Map(uncertain.filter(i => weights[i] > 0).map(i => [i, 0.5]));
  for (const i of runs) if (weights[i] > 0) bySitting.set(i, 1);
  return bySitting.size < minimumRuns ? 0 : [...bySitting].reduce((sum, [i, confidence]) => sum + weights[i] * confidence, 0);
}
