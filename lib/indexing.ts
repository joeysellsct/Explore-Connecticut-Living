// Use the same narrow production allowlist for metadata, robots and HTTP headers.
export function isProductionOrigin(url: string) {
  try {
    const parsed = new URL(url);
    return parsed.origin === url && (
      url === 'https://exploreconnecticutliving.com' ||
      url === 'https://www.exploreconnecticutliving.com'
    );
  } catch {
    return false;
  }
}
