export type UtmParams = {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
};

const UTM_STORAGE_KEY = "dt_utm";

export function readUtmFromSearch(search: string): UtmParams {
  const params = new URLSearchParams(
    search.startsWith("?") ? search.slice(1) : search,
  );

  return compactUtm({
    utmSource: params.get("utm_source") ?? undefined,
    utmMedium: params.get("utm_medium") ?? undefined,
    utmCampaign: params.get("utm_campaign") ?? undefined,
    utmTerm: params.get("utm_term") ?? undefined,
    utmContent: params.get("utm_content") ?? undefined,
  });
}

export function compactUtm(params: UtmParams): UtmParams {
  const next: UtmParams = {};
  const assign = (key: keyof UtmParams, value?: string) => {
    const trimmed = value?.trim();
    if (trimmed) next[key] = trimmed.slice(0, 200);
  };
  assign("utmSource", params.utmSource);
  assign("utmMedium", params.utmMedium);
  assign("utmCampaign", params.utmCampaign);
  assign("utmTerm", params.utmTerm);
  assign("utmContent", params.utmContent);
  return next;
}

export function persistUtm(params: UtmParams) {
  if (typeof window === "undefined") return;
  if (!params.utmSource && !params.utmMedium && !params.utmCampaign) return;
  try {
    sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(params));
  } catch {
    // Private mode, disabled storage, or quota — analytics must not break the page.
  }
}

export function getStoredUtm(): UtmParams {
  if (typeof window === "undefined") return {};
  try {
    const raw = sessionStorage.getItem(UTM_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as UtmParams;
    return compactUtm(parsed);
  } catch {
    return {};
  }
}

export function trackEvent(
  name: string,
  payload?: Record<string, string | number | boolean | undefined>,
) {
  if (typeof window === "undefined") return;

  const detail = { name, ...payload, ts: Date.now() };
  window.dispatchEvent(new CustomEvent("dt:analytics", { detail }));

  const dataLayer = (
    window as Window & { dataLayer?: Array<Record<string, unknown>> }
  ).dataLayer;
  if (Array.isArray(dataLayer)) {
    dataLayer.push({ event: name, ...payload });
  }
}
