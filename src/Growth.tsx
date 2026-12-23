import type { CSSProperties } from 'react';
import { funnel, revenue } from './data';
import useSeen from './useSeen';

const maxRevenue = Math.max(...revenue.map((r) => r.usd));
const maxFunnel = Math.max(...funnel.flatMap((f) => [f.before, f.after]));

/** 유리병 일기의 월 매출과 개선 전후 지표. 막대는 스크롤해서 화면에 들어올 때 차오른다. */
export default function Growth() {
  const columns = useSeen<HTMLOListElement>(0.5);
  const pairs = useSeen<HTMLUListElement>(0.8);

  return (
    <div className="growth">
      <figure>
        <figcaption>
          <h3>석 달 만에 월 매출 $19에서 $846으로</h3>
          <p>8월에 광고를 붙이고 인앱결제를 더했습니다. 11월에는 인앱결제가 광고 매출을 넘었습니다.</p>
        </figcaption>
        <ol className="columns" ref={columns}>
          {revenue.map((r) => (
            <li key={r.month}>
              <span className="plot">
                <b>${r.usd}</b>
                <span className="column" style={{ '--full': `calc(var(--plot) * ${r.usd / maxRevenue})` } as CSSProperties} />
              </span>
              <span>
                {r.month}
                {r.note && <small> {r.note}</small>}
              </span>
            </li>
          ))}
        </ol>
      </figure>

      <figure>
        <figcaption>
          <h3>첫 일기를 쓰게 하자 더 많이 돌아왔습니다</h3>
          <p>
            일기를 저장한 사용자의 다음 날 리텐션은 45.0%, 저장하지 않은 사용자는 8.1%였습니다. 그래서 첫 일기 앞의
            광고를 없애고, 필수 대화를 5회에서 3회로 줄였습니다.
          </p>
        </figcaption>
        <ul className="pairs" ref={pairs}>
          {funnel.map((f) => (
            <li key={f.label}>
              <span className="pair-label">{f.label}</span>
              {(['before', 'after'] as const).map((k) => (
                <span className={`pair ${k}`} key={k}>
                  <small>{k === 'before' ? '전' : '후'}</small>
                  <span className="track">
                    <span style={{ '--full': `${(f[k] / maxFunnel) * 100}%` } as CSSProperties} />
                  </span>
                  <b>{f[k].toFixed(2)}%</b>
                </span>
              ))}
            </li>
          ))}
        </ul>
        <p className="source">Amplitude 적용 전후 관측값. D7–D14 리텐션은 일별 코호트의 산술평균입니다.</p>
      </figure>
    </div>
  );
}
