import { useCallback, useSyncExternalStore } from "react";
import { hasNewPost } from "@/lib/blog/newPost";

const CHECK_INTERVAL_MS = 60 * 1000;

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, CHECK_INTERVAL_MS);
  return () => window.clearInterval(timer);
}

/**
 * 메뉴에 New 뱃지를 달지 알려 주는 훅
 * 페이지가 빌드 때 만들어지므로 서버에서는 항상 false, 브라우저에서 지금 시각으로 판단
 */
export function useNewPost(sortDates: string[]) {
  const getSnapshot = useCallback(() => hasNewPost(sortDates, Date.now()), [sortDates]);
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
