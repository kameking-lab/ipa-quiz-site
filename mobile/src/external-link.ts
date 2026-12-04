import { Browser } from "@capacitor/browser";
import { isQualificationUrl } from "../shared/qualification-schedules";
import { openQualificationUrl } from "./qualification-platform";

export function handleNativeExternalLink(event: MouseEvent, url: URL, siteOrigin: string, onError: () => void) {
  if (url.origin === siteOrigin || url.protocol !== "https:") return;
  event.preventDefault();
  event.stopPropagation();
  void (isQualificationUrl(url.href) ? openQualificationUrl(url.href) : Browser.open({ url: url.href })).catch(onError);
}
