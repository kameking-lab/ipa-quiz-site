import manifest from "./pace-anim.generated.json";

/** What the progress chihuahua can be seen doing on the home track. */
export const PACE_MOODS = ["run", "sleep", "play", "eat"] as const;
export type PaceMood = (typeof PACE_MOODS)[number];

export interface PaceClip {
  mood: PaceMood;
  src: string;
  /** Square frames laid out left to right. A single frame gently breathes instead. */
  frames: number;
}

export interface PaceMoodContext {
  /** Local hour, 0-23. */
  hour: number;
  /** At least one answer today. */
  studiedToday: boolean;
  /** Every planned question is cleared, or the exam has passed. */
  finished: boolean;
}

interface ManifestClip { src: string; frames: number }
const generated = manifest as { states: Partial<Record<PaceMood, ManifestClip>>; fallback: Partial<Record<PaceMood, ManifestClip>> };

/** How long each mood stays before the next one is chosen. */
export const PACE_MOOD_DWELL_MS: Record<PaceMood, number> = { run: 9_000, sleep: 14_000, play: 8_000, eat: 9_000 };
/** One loop of a strip. Slower than the arrival sprint so the idle loop stays calm. */
export const PACE_FRAME_MS: Record<PaceMood, number> = { run: 90, sleep: 260, play: 140, eat: 180 };

/**
 * The clips the track can show. The running outfit stays the qualification's own
 * sprite; drawn clips in public/images/home/pace-anim replace the stills when present.
 */
export function paceClips(run: ManifestClip): Partial<Record<PaceMood, PaceClip>> {
  const clips: Partial<Record<PaceMood, PaceClip>> = {};
  for (const mood of PACE_MOODS) {
    const drawn = generated.states[mood];
    // A drawn run cycle stands in only for outfits that still have the old 4-frame sprite.
    const source = mood === "run" ? (run.frames > 4 || !drawn ? run : drawn) : drawn ?? generated.fallback[mood];
    if (source && source.frames > 0) clips[mood] = { mood, src: source.src, frames: source.frames };
  }
  return clips;
}

/** Weighted moods for the moment: lively after studying, sleepy at night, resting once finished. */
export function paceMoodCycle({ hour, studiedToday, finished }: PaceMoodContext): PaceMood[] {
  const night = hour >= 22 || hour < 5;
  if (night) return ["sleep", "sleep", "sleep", "eat"];
  if (finished) return ["play", "sleep", "eat", "play"];
  if (studiedToday) return ["run", "play", "eat", "run", "play"];
  return ["run", "run", "play", "eat", "sleep"];
}

/** Small deterministic generator so a server render, tests and the browser agree. */
function mix(value: number) {
  let x = value | 0;
  x = Math.imul(x ^ (x >>> 16), 0x45d9f3b);
  x = Math.imul(x ^ (x >>> 16), 0x45d9f3b);
  return (x ^ (x >>> 16)) >>> 0;
}

export function paceSeed(text: string) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
  return hash >>> 0;
}

/** Chooses the next mood among the clips that exist, avoiding an immediate repeat when possible. */
export function pickPaceMood(available: readonly PaceMood[], context: PaceMoodContext, step: number, seed: number, previous?: PaceMood): PaceMood {
  const cycle = paceMoodCycle(context).filter(mood => available.includes(mood));
  const pool = cycle.length ? cycle : available.length ? [...available] : ["run" as const];
  const distinct = pool.filter(mood => mood !== previous);
  const choices = distinct.length ? distinct : pool;
  return choices[mix(seed + step * 7919) % choices.length];
}
