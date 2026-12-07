export interface Platform {
  os: "desktop" | "ios" | "android" | "harmony"
  embedded: boolean
}

/** UA detection is a navigation hint, not a guarantee that an app is installed. */
export function detectPlatform(
  userAgent = typeof navigator === "undefined" ? "" : navigator.userAgent,
  maxTouchPoints = typeof navigator === "undefined" ? 0 : navigator.maxTouchPoints,
): Platform {
  let os: Platform["os"] = "desktop"

  // Harmony browsers can include Android compatibility tokens as well.
  if (/HarmonyOS|OpenHarmony/i.test(userAgent)) {
    os = "harmony"
  } else if (
    /iPhone|iPad|iPod/i.test(userAgent) ||
    (/Macintosh/i.test(userAgent) && maxTouchPoints > 1)
  ) {
    // iPadOS may send a desktop Safari UA; a Mac UA alone is not enough.
    os = "ios"
  } else if (/Android/i.test(userAgent)) {
    os = "android"
  }

  const embedded =
    /MicroMessenger|DingTalk|Weibo/i.test(userAgent) ||
    /(?:^|[\s;(])(?:QQ|QQHD)\/\d/i.test(userAgent)

  // QQBrowser / MQQBrowser by themselves identify a standalone browser, not QQ's webview.
  return { os, embedded }
}
