"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { persistUtm, readUtmFromSearch, trackEvent } from "@/lib/analytics";

const TRACKABLE = "a[href], button, [data-analytics]";

export function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    persistUtm(readUtmFromSearch(window.location.search));
    trackEvent("page_view", { path: pathname });
  }, [pathname]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const origin = event.target;
      if (!(origin instanceof Element)) return;
      const target = origin.closest(TRACKABLE);
      if (!(target instanceof HTMLElement)) return;

      const explicit = target.getAttribute("data-analytics");
      if (explicit) {
        trackEvent(explicit);
        return;
      }

      if (!(target instanceof HTMLAnchorElement)) return;
      const href = target.getAttribute("href") || "";
      if (href.startsWith("tel:")) {
        trackEvent("phone_click");
      } else if (href.startsWith("mailto:")) {
        trackEvent("email_click");
      } else if (href.includes("wa.me") || href.includes("whatsapp")) {
        trackEvent("whatsapp_click");
      } else if (href.startsWith("/projects/")) {
        trackEvent("project_view", { path: href });
      }
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
