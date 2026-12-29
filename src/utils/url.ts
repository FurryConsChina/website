import { PUBLIC_URL } from "@/utils/env";
import { currentSupportLocale } from "@/utils/locale";

export function getOrganizationDetailUrl({
  organizationSlug,
  locale = "zh-Hans",
  fullUrl = false,
}: {
  organizationSlug: string;
  locale?: currentSupportLocale;
  fullUrl?: boolean;
}) {
  let path = `/organization/${organizationSlug}`;

  if (locale !== "zh-Hans") {
    path = `/${locale}${path}`;
  }

  if (fullUrl) {
    path = `https://${PUBLIC_URL}${path}`;
  }

  return path;
}

export function getEventDetailUrl({
  urlKey,
  locale = "zh-Hans",
  fullUrl = false,
}: {
  urlKey: string;
  locale?: currentSupportLocale;
  fullUrl?: boolean;
}) {
  let path = `/event/${urlKey}`;

  if (locale !== "zh-Hans") {
    path = `/${locale}${path}`;
  }

  if (fullUrl) {
    path = `https://${PUBLIC_URL}${path}`;
  }

  return path;
}

export function normalizeExternalUrl(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed || (trimmed.startsWith("/") && !trimmed.startsWith("//"))) {
    return null;
  }

  // 显式带 scheme:// 时仅放行 http/https；其余非端口冒号（如 javascript:、mailto:）直接拒绝
  const hasProtocol = /^[a-zA-Z][a-zA-Z\d+.-]*:\/\//.test(trimmed);
  if (!hasProtocol && !trimmed.startsWith("//") && /^[a-zA-Z][a-zA-Z\d+.-]*:(?!\d+(?:[/?#]|$))/.test(trimmed)) {
    return null;
  }

  const candidate = hasProtocol ? trimmed : trimmed.startsWith("//") ? `https:${trimmed}` : `https://${trimmed}`;

  try {
    const url = new URL(candidate);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return null;
    }
    if (!hasProtocol && !url.hostname.includes(".")) {
      return null;
    }
    return url.href;
  } catch {
    return null;
  }
}
