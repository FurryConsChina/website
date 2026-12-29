import API from "@/api";
import type { SloganSetting } from "@/types/siteSetting";

const SLOGAN_CACHE_TTL_MS = 5 * 60 * 1000;

export class SiteSettingsAPI {
  static async getSlogan(): Promise<SloganSetting | null> {
    const response = await API.get<{ slogan: SloganSetting | null }>("website/site-settings", {
      timeout: 5000,
      cache: {
        enabled: true,
        ttl: SLOGAN_CACHE_TTL_MS,
      },
    });
    return response.data.slogan;
  }
}
