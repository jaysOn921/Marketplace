/**
 * Translates English text with a catalog keyed by that English, where {name} stands for the
 * parts that change (a title, an amount, a reason…). Text with no translation is returned as is.
 */
export function createTranslator(catalog: Record<string, string>) {
  const exact = new Map<string, string>();
  const templates: { pattern: RegExp; names: string[]; out: string }[] = [];
  for (const [en, out] of Object.entries(catalog)) {
    if (!/\{\w+\}/.test(en)) {
      exact.set(en, out);
      continue;
    }
    const names: string[] = [];
    const source = en
      .split(/(\{\w+\})/)
      .map((part) => {
        const name = /^\{(\w+)\}$/.exec(part)?.[1];
        if (!name) return part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        names.push(name);
        return '(.+?)';
      })
      .join('');
    templates.push({ pattern: new RegExp(`^${source}$`, 's'), names, out });
  }

  return function translate(text: string, depth = 0): string {
    const hit = exact.get(text);
    if (hit !== undefined) return hit;
    for (const t of templates) {
      const m = t.pattern.exec(text);
      if (!m) continue;
      const values = Object.fromEntries(
        t.names.map((n, i) => [n, depth < 2 ? translate(m[i + 1]!, depth + 1) : m[i + 1]!]),
      );
      const result = t.out.replace(/\{(\w+)\}/g, (_, n: string) => values[n] ?? '');
      // A sentence that starts with a filled-in word ("mnunuzi ameripoti…") still gets a capital.
      return /^\p{Lu}/u.test(text) ? result.charAt(0).toUpperCase() + result.slice(1) : result;
    }
    return text;
  };
}
