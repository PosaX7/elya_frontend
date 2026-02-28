export function getApiUrl(endpoint: string) {
  const HOST = "localhost";
  return `http://${HOST}:8000/api/${endpoint}/`;
}
