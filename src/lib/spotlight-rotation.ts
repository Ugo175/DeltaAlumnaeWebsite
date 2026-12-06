// December 2026 starts with the first Soror in the chapter's existing list.
const rotationStart = 2026 * 12 + 11;

export function featuredSpotlightIndex(chapterDate: string, count: number): number {
  if (count < 1) return 0;
  const month = Number(chapterDate.slice(0, 4)) * 12 + Number(chapterDate.slice(5, 7)) - 1;
  const elapsed = Math.max(0, month - rotationStart);
  return elapsed % count;
}
