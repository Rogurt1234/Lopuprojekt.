export function normalizeTitle(title: string) {
  return title
    .normalize('NFKC')
    .toLocaleLowerCase('et')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
export function normalizeArticleUrl(value: string) {
  const url = new URL(value);
  url.protocol = 'https:';
  url.hash = '';
  url.hostname = url.hostname.replace(/^(?:m|mobile|amp)\./, '').replace(/^www\./, '');
  url.pathname =
    url.pathname
      .replace(/\/(?:amp)(?:\/|$)/gi, '/')
      .replace(/\.amp$/i, '')
      .replace(/\/+$/, '') || '/';
  for (const key of [...url.searchParams.keys()])
    if (
      /^(?:utm_.*|fbclid|gclid|dclid|mc_cid|mc_eid|ref|referrer|source|campaign|tracking.*|_ga|amp|output|cmpid|ocid|s_cid)$/i.test(
        key,
      )
    )
      url.searchParams.delete(key);
  url.searchParams.sort();
  return url.toString().replace(/\/$/, '');
}
export function trigrams(value: string) {
  const text = normalizeTitle(value),
    result = new Set<string>();
  for (let i = 0; i < text.length - 2; i++) result.add(text.slice(i, i + 3));
  return result;
}
export function titleSimilarity(a: string, b: string) {
  const left = trigrams(a),
    right = trigrams(b);
  if (!left.size || !right.size) return normalizeTitle(a) === normalizeTitle(b) ? 1 : 0;
  const intersection = [...left].filter((term) => right.has(term)).length;
  return intersection / (left.size + right.size - intersection);
}
export const categoryForTopic = (topic: string | null): string =>
  ({
    sports: 'sport',
    business: 'economy',
    technology: 'tech',
    science: 'science',
    culture: 'culture',
    estonia: 'politics',
    health: 'science',
    world: 'world',
  })[topic ?? ''] ?? 'world';
