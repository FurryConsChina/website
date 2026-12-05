import { NextRequest, NextResponse } from "next/server";

const legacyOrganizationSlugs = new Map<string, string>([
  ["UTFG", "utfg"],
  ["furryCMF", "furrycmf"],
  ["FCC", "fcc"],
  ["Furrybarqiwuzhi", "furrybarqiwuzhi"],
  ["Dreams", "dreams"],
  ["ssj", "hbf"],
]);

export default function proxy(request: NextRequest) {
  const { pathname, search, locale } = request.nextUrl;
  const localePrefix = locale && locale !== "zh-Hans" ? `/${locale}` : "";
  const pathSegments = pathname.split("/").filter(Boolean);

  // 1. 旧根路径 /:legacyOrg 或新前缀 /organization/:legacyOrg 直接 308 到规范展商详情页
  if (pathSegments.length === 1) {
    const targetSlug = legacyOrganizationSlugs.get(pathSegments[0]);
    if (targetSlug) {
      return NextResponse.redirect(new URL(`${localePrefix}/organization/${targetSlug}${search}`, request.url), 308);
    }
  }

  if (pathSegments.length === 2 && pathSegments[0] === "organization") {
    const targetSlug = legacyOrganizationSlugs.get(pathSegments[1]);
    if (targetSlug) {
      return NextResponse.redirect(new URL(`${localePrefix}/organization/${targetSlug}${search}`, request.url), 308);
    }
  }

  // 2. 旧版活动路径 /:legacyOrg/:slug 规范化展商 slug 后交由 /[organization]/[slug] 301 到 /event/[urlKey]
  if (pathSegments.length >= 2 && pathSegments[0] !== "organization") {
    const targetSlug = legacyOrganizationSlugs.get(pathSegments[0]);
    if (targetSlug) {
      const slug = pathSegments.slice(1).join("/");
      return NextResponse.redirect(new URL(`${localePrefix}/${targetSlug}/${slug}`, request.url), 308);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Exclude API routes, static files, image optimizations, and .png files
    "/((?!api|_next/static|_next/image|.*\\.png$).*)",
  ],
};
