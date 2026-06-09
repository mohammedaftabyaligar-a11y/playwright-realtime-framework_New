// Simple utility functions that can be reused across tests and page objects.
// Used by HomePage for URL building and by tests for text formatting.

export function buildSearchUrl(searchTerm: string): string {
  return `/s?k=${encodeURIComponent(searchTerm)}`;
}

export function formatProductName(productName: string): string {
  return productName.trim();
}
