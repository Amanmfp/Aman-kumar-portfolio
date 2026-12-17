export function formatDateRange(
  startDate: string,
  endDate?: string | "Present",
) {
  if (!endDate || endDate === "Present") {
    return `${startDate} — Present`;
  }

  return `${startDate} — ${endDate}`;
}

export function formatYear(year: number) {
  return String(year);
}
