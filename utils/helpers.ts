export function buildSearchUrl(searchTerm: string): string {
  return `/s?k=${encodeURIComponent(searchTerm.trim())}`;
}

export function formatProductName(productName: string): string {
  return productName.trim();
}

export function normalizeText(value: string): string {
  return value.replace(/\s+/g, ' ').trim().toLowerCase();
}

export function pickRandomItem<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}
