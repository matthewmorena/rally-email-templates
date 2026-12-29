export function requireHttpsUrl(value: string): string {
  const url = new URL(value);

  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password
  ) {
    throw new Error("A valid HTTPS URL is required.");
  }

  return url.href;
}