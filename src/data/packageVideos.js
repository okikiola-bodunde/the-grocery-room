// Add the TikTok share URLs for each package when they are ready.
// Example: https://www.tiktok.com/@account/video/1234567890123456789
export const packageVideos = {
  '20k': '',
  '30k': '',
  '50k': '',
};

export function getTikTokVideoId(url = '') {
  return url.match(/\/video\/(\d+)/)?.[1] ?? null;
}
