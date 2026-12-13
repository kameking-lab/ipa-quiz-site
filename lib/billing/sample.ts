/** Public fixed example; anonymity cannot be used to rotate the sample pool. */
export const BILLING_SAMPLE_ID = "fp2-2026-published-gakka-q1";

export function isPublicPracticeSample(id: string, strict: boolean, native: boolean) {
  return !strict && !native && id === BILLING_SAMPLE_ID;
}
