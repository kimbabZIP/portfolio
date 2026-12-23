import type { ReactNode } from 'react';
import type { Case } from './data';

function Cases({ items }: { items: Case[] }) {
  return (
    <div className="cases">
      {items.map((c) => (
        <article className="case" key={c.title}>
          <header>
            <h3>{c.title}</h3>
            {c.result && (
              <p className="case-result">
                <strong>{c.result}</strong>
                <span>{c.metric}</span>
              </p>
            )}
          </header>
          <div className="case-body">
            <dl>
              <dt>문제</dt>
              <dd>{c.problem}</dd>
              <dt>해결</dt>
              <dd>{c.solution}</dd>
            </dl>
            {c.image && (
              <img src={c.image.src} alt={c.image.alt} width={c.image.w} height={c.image.h} loading="lazy" />
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

interface Props {
  theme: 'yellow' | 'navy';
  title: string;
  summary: ReactNode;
  facts: [string, string][];
  actions: { label: string; href: string }[];
  image: ReactNode;
  work: { title: string; body: string }[];
  results: { value: string; label: string }[];
  resultsNote?: string;
  children?: ReactNode;
  casesTitle: string;
  cases: Case[];
  next: { label: string; href: string };
}

/** 대표 프로젝트 상세 페이지: 무슨 프로젝트인지, 맡은 일, 성과, 해결한 문제 순서 */
export default function Project(p: Props) {
  return (
    <main id="top">
      <section className={`cover ${p.theme}`}>
        <div className="wrap">
          <div className="cover-text">
            <a className="back" href="#projects">대표 프로젝트로 돌아가기</a>
            <h1 tabIndex={-1}>{p.title}</h1>
            <div className="lede">{p.summary}</div>
            <dl className="facts">
              {p.facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="actions">
              {p.actions.map((a) => (
                <a className="button" href={a.href} key={a.label}>{a.label}</a>
              ))}
            </p>
          </div>
          {p.image}
        </div>
      </section>

      <section className="band">
        <div className="wrap intro">
          <h2>제가 한 일</h2>
          <ul className="work">
            {p.work.map((w) => (
              <li key={w.title}>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band results">
        <div className="wrap">
          <h2>이룬 성과</h2>
          <ul className="figures">
            {p.results.map((r) => (
              <li key={r.label}>
                <strong>{r.value}</strong>
                <span>{r.label}</span>
              </li>
            ))}
          </ul>
          {p.resultsNote && <p className="source">{p.resultsNote}</p>}
          {p.children}
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="cases-head">{p.casesTitle}</h2>
          <Cases items={p.cases} />
          <p className="actions">
            <a className="button" href={p.next.href}>{p.next.label}</a>
          </p>
        </div>
      </section>
    </main>
  );
}
