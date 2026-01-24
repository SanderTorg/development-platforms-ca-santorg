/**
 *
 * @param date Date | string - The date to be converted to string
 * @returns {string} ISO string representation of the date
 */

export function dateToString(date: Date | string) {
  if (typeof date === "string") return date;
  return date.toISOString();
}
