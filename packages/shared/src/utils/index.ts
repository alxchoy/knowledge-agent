export function truncateText(text: string, maxChars: number): string {
  if (text.length <= maxChars) return text;
  return `${text.slice(0, maxChars)} ...`;
}

export function formatCitationLabel(index: number, documentTitle: string): string {
  return `[${String(index + 1)}] ${documentTitle}`;
}
