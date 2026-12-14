/**
 * 예약 공개 기준일(KST, YYYY-MM-DD). 빌드할 때 vite.config.ts가 넣는다.
 * 요청 시점이 아니라 빌드 시점 값이라 서버·브라우저 화면이 항상 같고, 매일 자동 재배포로 다음 날 글이 열린다.
 */
declare const __PUBLISH_DATE__: string;

/** 예약 공개를 멈추려면 날짜를 넣는다. 예: '2026-12-25' → 12/25 이후 예정 글은 계속 숨김. 빈칸이면 일정대로 공개 */
export const PUBLISH_HOLD_AFTER = '' as string;

export const publishCutoff: string =
  PUBLISH_HOLD_AFTER && PUBLISH_HOLD_AFTER < __PUBLISH_DATE__
    ? PUBLISH_HOLD_AFTER
    : __PUBLISH_DATE__;

/** 공개일이 없거나 이미 지난 콘텐츠만 true */
export const isReleased = (item: { publishedAt?: string }) =>
  !item.publishedAt || item.publishedAt <= publishCutoff;
