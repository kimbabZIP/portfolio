// 새로고침하면 브라우저는 화면이 그려진 뒤에야 스크롤을 되돌려서, 페이드인할 요소를 엉뚱한 위치에서 고르게 된다.
// 그래서 떠날 때 위치를 적어 두고, 첫 화면을 그리는 순간 직접 되돌린다.
const KEY = 'scroll-y';

addEventListener('pagehide', () => {
  history.scrollRestoration = 'manual';
  try {
    sessionStorage.setItem(KEY, String(scrollY));
  } catch {
    // 저장소를 쓸 수 없으면 맨 위에서 시작한다
  }
});
// 뒤로 가기로 보존된 페이지가 되살아난 경우
addEventListener('pageshow', (e) => {
  if (e.persisted) history.scrollRestoration = 'auto';
});

/** 새로고침이나 뒤로 가기로 열렸으면 떠날 때의 위치를, 아니면 undefined를 돌려준다. */
export function savedScroll() {
  history.scrollRestoration = 'auto';
  const [nav] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
  if (nav?.type !== 'reload' && nav?.type !== 'back_forward') return undefined;
  try {
    return Number(sessionStorage.getItem(KEY)) || undefined;
  } catch {
    return undefined;
  }
}
