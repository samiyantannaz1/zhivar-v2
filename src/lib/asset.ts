
const BASE_PATH = process.env.NODE_ENV === "production" ? "/zhivar-v2" : "";

export function asset(path: string) {
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
