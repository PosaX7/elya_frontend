export function getApiUrl(endpoint: string) {
  const HOST = "http://localhost:8000";
  return `${HOST}/api/${endpoint}`;
}
