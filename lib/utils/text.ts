export function sanitizePlainText(value: unknown, maxLength = 500): string {
  if (typeof value !== "string") return "";

  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F<>]/g, "")
    .replace(/\s+\n/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function interpolateInvitation(template: string, fullName: string): string {
  return sanitizePlainText(template.replaceAll("{nombre}", fullName), 900);
}

export function formatEventDateTime(isoDate: string, timezone: string) {
  const date = new Date(isoDate);

  return {
    date: new Intl.DateTimeFormat("es-PE", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
      timeZone: timezone
    }).format(date),
    time: new Intl.DateTimeFormat("es-PE", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: timezone
    }).format(date)
  };
}
