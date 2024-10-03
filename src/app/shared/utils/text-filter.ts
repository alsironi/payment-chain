export function textContains(haystack: string | undefined | null, needle: string): boolean {
  const q = needle.trim().toLowerCase();
  if (!q) return true;
  return (haystack || '').toLowerCase().includes(q);
}
