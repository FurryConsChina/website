import axios from "axios";
import { setupCache } from "axios-cache-interceptor";

const API = setupCache(
  axios.create({
    baseURL: process.env.FEC_API_URL,
    timeout: 30000,
    headers: {
      Authorization: process.env.FEC_API_TOKEN,
    },
  }),
  {
    // 默认关闭缓存，由各接口按需显式开启（cache: { enabled: true, ttl }）
    enabled: false,
    interpretHeader: false,
    cacheTakeover: false,
  },
);

export default API;
