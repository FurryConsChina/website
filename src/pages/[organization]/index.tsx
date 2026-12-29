import { OrganizationsAPI } from "@/api/organizations";
import { formatLocale } from "@/utils/locale";
import { getOrganizationDetailUrl } from "@/utils/url";
import axios from "axios";
import { GetServerSidePropsContext } from "next";
import * as z from "zod/v4";

export default function LegacyOrganizationDetail() {
  return null;
}

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const params = z
    .object({
      organization: z
        .string()
        .min(1)
        .regex(/^[a-zA-Z0-9-]+$/),
    })
    .safeParse(context.params);

  if (!params.success) {
    return { notFound: true };
  }

  try {
    const data = await OrganizationsAPI.getOrganizationDetail(params.data.organization);
    if (!data?.organization?.slug) {
      return { notFound: true };
    }

    const baseDestination = getOrganizationDetailUrl({
      organizationSlug: data.organization.slug,
      locale: formatLocale(context.locale),
    });

    const pageResult = z.coerce
      .number()
      .int()
      .min(1)
      .max(Number.MAX_SAFE_INTEGER)
      .safeParse(context.query.page ?? 1);
    const pageQuery =
      !Array.isArray(context.query.page) && pageResult.success && pageResult.data > 1 ? `?page=${pageResult.data}` : "";

    context.res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=300");

    return {
      redirect: {
        destination: `${baseDestination}${pageQuery}`,
        statusCode: 301,
      },
    };
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return { notFound: true };
    }
    throw error;
  }
}
