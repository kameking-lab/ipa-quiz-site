// Shared Slack Incoming Webhook sender.
//
// Inbound user signals (feedback / question comments / question ratings /
// contact) are forwarded here so they actually reach the team instead of only
// landing in ephemeral Vercel logs. SLACK_WEBHOOK_URL is the same secret used by
// the cost cap (lib/ai/cost-guard) and the health-check cron.

const TIMEOUT_MS = 3_000;
const SECTION_LIMIT = 3_000;

interface PlainTextOptions {
  format: "plain_text";
  summary: string;
}

function escapeSlackText(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function plainTextBlocks(text: string) {
  const chunks: string[] = [];
  let chunk = "";
  function append(escaped: string) {
    if (chunk.length + escaped.length > SECTION_LIMIT) {
      chunks.push(chunk);
      chunk = "";
    }
    chunk += escaped;
  }

  // Count the encoded length, keeping each emoji and escape sequence together.
  const graphemes = new Intl.Segmenter("ja", { granularity: "grapheme" });
  for (const { segment } of graphemes.segment(text)) {
    const escaped = escapeSlackText(segment);
    if (escaped.length <= SECTION_LIMIT) {
      append(escaped);
    } else {
      // A single grapheme can exceed the limit with many combining marks.
      for (const point of segment) append(escapeSlackText(point));
    }
  }
  if (chunk) chunks.push(chunk);
  return chunks.map((part) => ({
    type: "section",
    text: { type: "plain_text", text: part, emoji: false },
  }));
}

/**
 * Posts { text } by default. Plain-text blocks take unescaped text and a fixed
 * notification summary. Returns true on 2xx, never logs the message or throws.
 */
export async function sendSlackMessage(text: string, options?: PlainTextOptions): Promise<boolean> {
  const url = process.env.SLACK_WEBHOOK_URL;
  if (!url) {
    console.error("[slack] notification unavailable");
    return false;
  }
  try {
    const payload = options?.format === "plain_text"
      ? {
          text: options.summary,
          blocks: plainTextBlocks(text),
          unfurl_links: false,
          unfurl_media: false,
        }
      : { text };
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return res.ok;
  } catch {
    console.error("[slack] send failed");
    return false;
  }
}
