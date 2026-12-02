import archive from "./ipa-archive-index.json";
import { legacyExamPath } from "./legacy-exam-path";
import { IPA_TOP_CODES } from "./ipa-top";

const papers: Readonly<Record<string, Readonly<Record<string, string>>>> = archive;
const ipa = new Set<string>(IPA_TOP_CODES);
const editions = new Set(Object.keys(papers).map(paper => paper.slice(0, paper.lastIndexOf("/"))));

function contains(ranges: string, number: number) {
  return ranges.split(",").some(range => {
    const [first, last = first] = range.split("-").map(Number);
    return first <= number && number <= last;
  });
}

/** Only addresses attested by a paper are eligible for a permanent disposition. */
export function ipaArchiveDestination(path: string): string | 410 | undefined {
  const clean = path.replace(/\/$/, "");
  const [, prefix, second] = clean.toLowerCase().split("/");
  const exam = prefix === "q" ? second : prefix;
  if (!ipa.has(exam)) return;

  // The first AP launch links packed the session into the edition.
  const packed = /^\/ap\/q\/(\d{4}-[a-z]+)-(am|pm)\/(q\d+)$/i.exec(clean);
  const unprefixed = /^\/ap\/(\d{4}-[a-z]+)\/(am|pm)\/(q\d+)$/i.exec(clean);
  const old = packed ?? unprefixed;
  const candidate = old ? `/q/ap/${old[1]}/${old[2]}/${old[3]}` : clean;
  const parsed = legacyExamPath(candidate, true);
  if (parsed?.year && parsed.seasons?.length === 1) {
    const edition = `${exam}/${parsed.year}-${parsed.seasons[0]}`;
    if (!parsed.qnum) {
      if (editions.has(edition) && path !== "/" + edition) return "/" + edition;
      return;
    }
    const section = parsed.sections?.[0];
    const rules = papers[edition + "/" + section];
    if (!rules) return;
    const number = Number(parsed.qnum.slice(1));
    for (const [rule, ranges] of Object.entries(rules)) {
      if (!contains(ranges, number)) continue;
      if (rule === "gone") return 410;
      if (rule.startsWith("/q/")) return rule;
      const suffix = `/${parsed.year}-${parsed.seasons[0]}/${section}/${parsed.qnum}`;
      if (rule.startsWith("redirect/") || path !== "/q/" + exam + suffix) {
        return "/q/" + (rule.split("/")[1] ?? exam) + suffix;
      }
      return;
    }
  }

  // A truncated question link can still identify its paper. Never guess a question number.
  if (prefix !== "q") return;
  if (/^\/q\/[a-z]+$/i.test(clean)) return "/" + exam;
  const partial = clean.replace(/\/q$/i, "");
  const sectionOnly = legacyExamPath(partial + "/q1", true);
  if (sectionOnly?.year && sectionOnly.seasons?.length === 1) {
    const edition = exam + "/" + sectionOnly.year + "-" + sectionOnly.seasons[0];
    if (papers[edition + "/" + sectionOnly.sections?.[0]]) return "/" + edition;
  }
  const editionOnly = legacyExamPath(partial.slice(2), true);
  if (editionOnly?.year && editionOnly.seasons?.length === 1) {
    const edition = exam + "/" + editionOnly.year + "-" + editionOnly.seasons[0];
    if (editions.has(edition)) return "/" + edition;
  }
}

export function canonicalTopicEncoding(path: string): string | undefined {
  const match = /^(\/topics\/|\/[a-z\d-]+\/topic\/)([^/]+)\/?$/i.exec(path);
  if (!match) return;
  try {
    const decoded = decodeURIComponent(match[2]);
    // Decode a second layer only for encoded Japanese, preserving real percent signs in tags.
    const slug = /%(?:e[0-9a-f])%[89ab][0-9a-f]/i.test(decoded) ? decodeURIComponent(decoded) : decoded;
    if (!/[\u3000-\u30ff\u3400-\u9fff]/u.test(slug) || /[/\\]/.test(slug)) return;
    const canonical = match[1].toLowerCase() + encodeURIComponent(slug);
    if (canonical !== path) return canonical;
  } catch { /* Invalid escapes have no canonical target. */ }
}
