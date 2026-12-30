export function parseInstant(value: string): Date {
  const hasExplicitOffset = /(?:Z|[+-]\d{2}:\d{2})$/.test(value);
  const date = new Date(value);

  if (!hasExplicitOffset || Number.isNaN(date.getTime())) {
    throw new Error(
      "A valid timestamp with an explicit UTC offset is required."
    );
  }

  return date;
}

export function formatEasternDateTime(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(date);
}
// Compact date labels for fixture cards. The timezone is explicitly Eastern,
// regardless of the host environment or the recipient's browser settings.
export function formatEasternFixtureTime(date: Date): string {
  const dateLabel = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(date);
  const timeLabel = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(date);

  return `${dateLabel} · ${timeLabel}`;
}
