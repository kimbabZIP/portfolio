import { useEffect, useRef } from 'react';

const DELAY = 1500; // 0에서 멈춰 있는 시간(ms)
const DURATION = 3600; // 굴러가는 시간(ms)

/** 천천히 시작해 점점 빨라졌다가, 목표값 앞에서 다시 느려진다. */
const ease = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - 8 * (1 - t) ** 4);

/**
 * 값 v일 때 각 자리(일의 자리부터)의 눈금 위치.
 * 아랫자리가 9에서 0으로 넘어가는 동안에만 윗자리가 함께 돈다.
 */
function wheelPositions(v: number, count: number) {
  const out: number[] = [];
  let carry = v % 1;
  for (let i = 0; i < count; i++) {
    const digit = Math.floor(v / 10 ** i) % 10;
    out.push(digit + carry);
    carry = Math.max(0, digit + carry - 9);
  }
  return out;
}

interface Props {
  /** 최종 표시 문자열. 숫자는 굴러가는 자리가 되고 나머지는 그대로 보인다. 예: "$1,324" */
  value: string;
}

export default function Dial({ value }: Props) {
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const strips = Array.from(root.current!.querySelectorAll<HTMLElement>('.strip')).reverse();
    const target = Number(value.replace(/\D/g, ''));
    const paint = (v: number) =>
      wheelPositions(v, strips.length).forEach((pos, i) => {
        // 눈금은 0–9와 마지막 0까지 11칸
        strips[i].style.transform = `translateY(${(-pos / 11) * 100}%)`;
      });

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      paint(target);
      return;
    }

    paint(0);
    let frame = 0;
    let start: number | undefined;
    const tick = (now: number) => {
      start ??= now;
      const t = Math.min(1, Math.max(0, (now - start - DELAY) / DURATION));
      paint(t === 1 ? target : target * ease(t));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <span className="dial" ref={root} role="img" aria-label={value}>
      {Array.from(value, (ch, i) =>
        /\d/.test(ch) ? (
          <span className="wheel" key={i} aria-hidden="true">
            <span className="strip">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n, j) => (
                <span key={j}>{n}</span>
              ))}
            </span>
          </span>
        ) : (
          <span className="mark" key={i} aria-hidden="true">{ch}</span>
        ),
      )}
    </span>
  );
}
