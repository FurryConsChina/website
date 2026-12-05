import { useRouter } from "next/router";

export const useCurrentPath = () => {
  const { pathname } = useRouter();

  const isCurrentPath = (path: string, includeChild = false) => {
    if (includeChild) {
      return pathname === path || pathname.startsWith(`${path}/`);
    }
    return pathname === path;
  };

  return { pathname, isCurrentPath };
};
