/**
 * Cache-buster for artwork under /public. The path is the cache key in the
 * browser, at the CDN edge and in Next's image optimizer, so a file replaced
 * under the same name changes nothing for anyone else. Bump ASSET_V in the
 * same pass as any swap, and reference every /public image through asset().
 */
export const ASSET_V = '1';

export const asset = (path: string) => `${path}?v=${ASSET_V}`;
