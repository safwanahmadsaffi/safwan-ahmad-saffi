import { useEffect } from "react";

const SCRIPT_ID = "umami-analytics-script";

export default function UmamiAnalytics() {
  useEffect(() => {
    const scriptUrl = import.meta.env.VITE_UMAMI_SCRIPT_URL?.trim();
    const websiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID?.trim();

    if (!scriptUrl || !websiteId || document.getElementById(SCRIPT_ID)) return;

    let parsedUrl: URL;
    try {
      parsedUrl = new URL(scriptUrl);
    } catch {
      return;
    }

    if (parsedUrl.protocol !== "https:") return;

    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.src = parsedUrl.toString();
    script.async = true;
    script.dataset.websiteId = websiteId;
    script.dataset.autoTrack = "true";
    document.head.appendChild(script);
  }, []);

  return null;
}