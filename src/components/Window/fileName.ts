/** "Habit Flow" → "habit-flow" (used for window titles like habit-flow.app) */
export function fileName(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
