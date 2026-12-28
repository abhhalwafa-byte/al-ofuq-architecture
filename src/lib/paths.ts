const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Prefixes root-relative public asset paths with the configured Next.js basePath
 * so static exports work seamlessly under subpaths such as GitHub Pages.
 */
export function withBasePath(assetPath: string): string {
  if (!assetPath.startsWith("/")) return assetPath;
  if (!BASE_PATH || assetPath.startsWith(`${BASE_PATH}/`)) return assetPath;
  return `${BASE_PATH}${assetPath}`;
}
