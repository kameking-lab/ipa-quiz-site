// Flight records can cross script boundaries, even in the middle of a URL.
// Decode each document separately without running any of its inline scripts.
export function requiredQuestionScripts(documents: string[]) {
  const scripts = new Set<string>();
  for (const html of documents) {
    for (const [, path] of html.matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)="(\/_next\/static\/[^"?]+\.js)(?:\?[^"]*)?"/gi)) {
      scripts.add(path);
    }
    const flight: string[] = [];
    const addChunks = (text: string) => {
      for (const [, path] of text.matchAll(/"(?:\/_next\/)?(static\/(?:immutable\/)?chunks\/[^"?]+\.js)(?:\?[^"]*)?"/g)) {
        scripts.add("/_next/" + path);
      }
    };
    for (const [, script] of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) {
      const frame = script.trim().match(/^self\.__next_f\.push\(([\s\S]+)\);?$/);
      if (frame) {
        const [type, data] = JSON.parse(frame[1]);
        if (type === 1) flight.push(data);
        if (type === 3) flight.push(atob(data));
      } else if (script.trimStart().startsWith("(globalThis[")) {
        addChunks(script);
      }
    }
    addChunks(flight.join(""));
  }
  return [...scripts];
}
