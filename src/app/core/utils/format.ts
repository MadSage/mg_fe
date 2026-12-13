const IN_NUMBER_FORMATTER = new Intl.NumberFormat('en-IN');

/** Formats numeric quantities and prices using Indian digit grouping (e.g., 1,00,000). */
export function formatInNumber(value: number): string {
  return IN_NUMBER_FORMATTER.format(value);
}
