/**
 * Is this page open inside another app's built-in browser (Instagram, TikTok,
 * Facebook, Pinterest...)? Those often can't save a file, so anything that
 * hands over a download says so and offers a way out. Browser only.
 */
export function inAppBrowser(): boolean {
  try {
    return /Instagram|FBAN|FBAV|FB_IAB|musical_ly|BytedanceWebview|TikTok|Snapchat|Pinterest|LinkedInApp|Twitter|\bLine\//i.test(navigator.userAgent);
  } catch {
    return false;
  }
}
