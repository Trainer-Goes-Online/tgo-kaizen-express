export const TRACKING = {
  pixelId: (process.env.META_PIXEL_ID || process.env.NEXT_PUBLIC_META_PIXEL_ID || '').trim(),
  accessToken: (process.env.META_CAPI_ACCESS_TOKEN || '').trim(),
  testEventCode: (process.env.META_CAPI_TEST_EVENT_CODE || '').trim(),
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || '').trim(),
};

export const capiReady = () => Boolean(TRACKING.pixelId && TRACKING.accessToken);
