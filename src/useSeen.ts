import { useEffect, useRef } from 'react';

/**
 * 스크롤해서 화면에 들어온 요소에 'seen' 클래스를 한 번 붙인다. 실제 움직임은 styles.css에 있다.
 * @param visible 요소가 이 비율만큼 보이면 시작한다(0–1)
 */
export default function useSeen<T extends HTMLElement>(visible = 0) {
  const list = useRef<T>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add('seen');
          observer.unobserve(e.target);
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: visible },
    );
    for (const child of list.current!.children) observer.observe(child);
    return () => observer.disconnect();
  }, [visible]);

  return list;
}
