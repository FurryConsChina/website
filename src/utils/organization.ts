import { OrganizationLinkType } from "@/constants/organization";
import { normalizeExternalUrl } from "@/utils/url";

export function getOrganizationLink(organization: { links: { type: string; value: string }[] }, type: string) {
  const value = organization.links.find((link) => link.type === type)?.value?.trim();
  if (!value) return null;
  if (type === OrganizationLinkType.QQGroup) return value;
  return normalizeExternalUrl(value);
}
