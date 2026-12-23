// 페이지 전환: 텍스트가 위에서부터 차례로 먼저 움직이고, 다 끝나면 이미지와 컨테이너가 위에서부터 차례로 움직인다.

const DURATION = 240; // 요소 하나가 움직이는 시간(ms)
const TEXT_STEP = 40; // 다음 텍스트가 출발하기까지의 간격(ms)
const BOX_STEP = 80; // 다음 이미지·컨테이너가 출발하기까지의 간격(ms)
const MAX_SPREAD = 400; // 요소가 많아도 첫 출발부터 마지막 출발까지 이 시간을 넘기지 않는다

const BAR = 56; // 상단 메뉴바 높이(px). 그 뒤에 가려진 요소는 세지 않는다

const BACKGROUNDS = '.hero, .cover, .project, .results, .contact';
const BOXES = `${BACKGROUNDS}, .portrait, .phone, .logo, .project > img, .case-body img, .button, .column, .track, .timeline > li, .case`;
// 들어올 때 그래프 막대는 페이드인 대신 styles.css에서 0부터 차오른다
const GROWING = '.column, .track';

const inView = (el: Element) => {
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.bottom > BAR + 1 && r.top < innerHeight;
};

const byPosition = (a: Element, b: Element) => {
  const p = a.getBoundingClientRect();
  const q = b.getBoundingClientRect();
  return p.top - q.top || p.left - q.left;
};

/** 글자를 직접 담고 있는 가장 바깥 요소들. 버튼은 컨테이너로, 숫자 다이얼은 통째로 텍스트 하나로 본다. */
function findTexts(view: Element) {
  const found: Element[] = [];
  const walk = (el: Element) => {
    if (el.matches('.button')) return;
    const hasText = [...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.textContent!.trim());
    if (hasText || el.matches('.dial')) found.push(el);
    else for (const child of el.children) walk(child);
  };
  walk(view);
  return found;
}

function play(view: Element, frames: (el: Element, isBox: boolean) => Keyframe[], options: KeyframeAnimationOptions) {
  const texts = findTexts(view).filter(inView).sort(byPosition);
  const boxes = [...view.querySelectorAll(BOXES)].filter(inView).sort(byPosition);
  const animations: Animation[] = [];

  const run = (els: Element[], step: number, start: number, isBox: boolean) => {
    if (!els.length) return start;
    const gap = Math.min(step, MAX_SPREAD / els.length);
    els.forEach((el, i) => {
      const timing = { duration: DURATION, delay: start + i * gap, ...options };
      // 활동 목록은 글을 품고 있으므로 선과 점(가상 요소)만 움직인다
      const parts = isBox && el.matches('.timeline > li') ? ['::before', '::after'] : [undefined];
      for (const pseudoElement of parts) animations.push(el.animate(frames(el, isBox), { ...timing, pseudoElement }));
    });
    return start + (els.length - 1) * gap + DURATION;
  };

  const textEnd = run(texts, TEXT_STEP, 0, false);
  const end = run(boxes, BOX_STEP, textEnd, true);
  return { textEnd, end, cancel: () => animations.forEach((a) => a.cancel()) };
}

/** 지금 화면을 위로 띄우며 지운다. end는 모두 사라지는 시각(ms)이다. */
export const leave = (view: Element) =>
  play(
    view,
    (el, isBox) => {
      const transform = 'translateY(-36px)';
      // 컨테이너는 배경만 지운다. 투명도를 내리면 안에 든 이미지가 제 차례보다 먼저 사라진다.
      if (isBox && el.matches('.case')) return [{}, { borderColor: 'transparent' }];
      return [{}, isBox && el.matches(BACKGROUNDS) ? { backgroundColor: 'transparent', transform } : { opacity: 0, transform }];
    },
    { easing: 'ease-in', fill: 'forwards' },
  );

/** 새 화면을 나타나게 한다. */
export const enter = (view: Element) =>
  play(
    view,
    (el, isBox) => {
      if (isBox && el.matches(GROWING)) return [{}, {}];
      if (isBox && el.matches('.case')) return [{ borderColor: 'transparent' }, {}];
      // 안에 든 텍스트가 먼저 보여야 하므로 배경이 있는 컨테이너는 투명도가 아니라 배경색만 나타나게 한다.
      // 어두운 배경의 흰 글자는 배경이 깔리기 전까지 갈색으로 보여준다.
      if (isBox && el.matches(BACKGROUNDS)) {
        const from: Keyframe = { backgroundColor: 'transparent' };
        if (el.matches('.navy, .hero')) from.color = '#3d2119';
        return [from, {}];
      }
      return [{ opacity: 0, transform: 'translateY(28px)' }, {}];
    },
    { easing: 'ease-out', fill: 'backwards' },
  );
