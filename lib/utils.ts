export function splitPipe(v?: string): string[] {
  if (!v) return [];
  return String(v).split("|").map(s => s.trim()).filter(Boolean);
}
