import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Growth from './Growth';
import Home from './Home';
import Project from './Project';
import { savedScroll } from './restoreScroll';
import { enter, leave } from './transition';
import { aiCases, bottleResults, bottleWork, csCases, csResults, csWork, links } from './data';

// '#/…'는 상세 페이지, 나머지 해시는 홈 안의 구역이다. 해시를 쓰면 정적 호스팅에서 새로고침해도 404가 나지 않는다.
const pages = { '#/bottle-diary': '유리병 일기', '#/csforces': 'CSForces' } as const;
type Page = keyof typeof pages | 'home';
const currentPage = (): Page => (location.hash in pages ? (location.hash as Page) : 'home');

const PAUSE = 500; // 지금 화면이 다 사라진 뒤 상세 페이지가 나타나기 시작할 때까지의 시간(ms)

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function usePage() {
  const [page, setPage] = useState(currentPage);
  const view = useRef<HTMLDivElement>(null);
  const shown = useRef(page);
  const animateIn = useRef(!reducedMotion()); // 처음 열거나 새로고침할 때도 페이드인한다
  const drawn = useRef<Page>(undefined);

  useEffect(() => {
    let timer = 0;
    let leaving: ReturnType<typeof leave> | undefined;
    const reset = () => {
      clearTimeout(timer);
      leaving?.cancel();
      leaving = undefined;
      view.current?.classList.remove('leaving');
    };
    const show = (next: Page, animated: boolean) => {
      animateIn.current = animated;
      shown.current = next;
      setPage(next);
    };
    const onChange = () => {
      reset();
      const next = currentPage();
      if (next === shown.current) return;
      // 전환은 상세 페이지로 들어갈 때만 쓴다. 홈으로 돌아올 때는 바로 보여준다.
      if (next === 'home' || reducedMotion()) {
        show(next, false);
        return;
      }
      view.current!.classList.add('leaving');
      leaving = leave(view.current!);
      timer = window.setTimeout(() => show(next, true), leaving.end + PAUSE);
    };
    window.addEventListener('hashchange', onChange);
    return () => {
      reset();
      window.removeEventListener('hashchange', onChange);
    };
  }, []);

  useLayoutEffect(() => {
    document.title = page === 'home' ? '박윤수 포트폴리오' : `${pages[page]} | 박윤수 포트폴리오`;
    const initial = drawn.current === undefined;
    if (drawn.current === page) return; // StrictMode가 효과를 두 번 실행할 때
    drawn.current = page;

    const target = page === 'home' ? document.getElementById(location.hash.slice(1)) : null;
    const saved = initial ? savedScroll() : undefined;
    if (target && saved === undefined) target.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: saved ?? 0, behavior: 'instant' });
    if (!initial && page !== 'home') document.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });

    if (animateIn.current) {
      const el = view.current!;
      el.classList.add('entering');
      setTimeout(() => el.classList.remove('entering'), enter(el).textEnd);
    }
  }, [page]);

  return { page, view };
}

export default function App() {
  const { page, view } = usePage();
  return (
    <>
      <header className="bar">
        <a className="me" href="#top">박윤수</a>
        <nav aria-label="주요 메뉴">
          <a href="#projects">프로젝트</a>
          <a href="#activities">활동</a>
          <a href="#contact">연락처</a>
        </nav>
      </header>

      <div ref={view} key={page}>
        {page === 'home' && <Home />}

        {page === '#/bottle-diary' && (
          <Project
            key="bottle"
            theme="yellow"
            title="유리병 일기"
            summary={
              <p>
                빈 화면 앞에서 일기 쓰기가 막막한 사람을 위한 앱입니다. 고양이가 먼저 하루를 묻고, 나눈 대화를 일기로
                만들어 줍니다. 쓴 일기는 유리병에 담아 익명으로 나눌 수 있고, 한 주의 기분은 AI 리포트로 돌아봅니다.
              </p>
            }
            facts={[
              ['기간', '2026.05–진행 중'],
              ['역할', '3인 팀 팀장, Flutter 프론트엔드'],
              ['기술', 'Flutter, Spring Boot, PostgreSQL, AWS, OpenAI API, Langfuse'],
            ]}
            actions={[
              { label: 'App Store', href: links.appStore },
              { label: 'Google Play', href: links.playStore },
              { label: '홈페이지', href: links.bottle },
            ]}
            image={
              <img
                className="phone"
                src="./bottle-diary-phone.webp"
                width={760}
                height={899}
                alt="유리병 일기 앱 화면. 통나무집 안에서 고양이가 하루를 물어보고 있다."
              />
            }
            work={bottleWork}
            results={bottleResults}
            resultsNote="팀이 함께 만든 성과입니다. 다운로드와 사용자 수는 2026년 12월 4일 기준입니다."
            casesTitle="운영하며 고친 AI 문제"
            cases={aiCases}
            next={{ label: 'CSForces 보기', href: '#/csforces' }}
          >
            <Growth />
          </Project>
        )}

        {page === '#/csforces' && (
          <Project
            key="csforces"
            theme="navy"
            title="CSForces"
            summary={
              <p>
                Codeforces의 문제와 제출 데이터로 조선대학교 교내 알고리즘 대회를 여는 웹 플랫폼입니다. 대회 생성부터
                실시간 스코어보드, 종료 전 순위 비공개(프리즈), 레이팅 계산까지 대회 운영에 필요한 기능을 담았습니다.
              </p>
            }
            facts={[
              ['기간', '2025.11–2026.05'],
              ['역할', '프론트엔드 단독 구현, 백엔드와 배포 지원'],
              ['기술', 'React, TypeScript, Django REST Framework, Celery, Redis, Docker, Nginx'],
            ]}
            actions={[{ label: 'GitHub', href: links.csforcesRepo }]}
            image={<img className="logo" src="./csforces-logo.webp" width={800} height={812} alt="CSForces 로고" />}
            work={csWork}
            results={csResults}
            casesTitle="대회를 열며 고친 문제"
            cases={csCases}
            next={{ label: '유리병 일기 보기', href: '#/bottle-diary' }}
          />
        )}

        <footer className="band contact" id="contact">
          <div className="wrap">
            <h2>함께 만들 일이 있다면 연락 주세요</h2>
            <a className="mail" href={`mailto:${links.email}`}>{links.email}</a>
            <p className="actions">
              <a className="button" href={links.linkedin}>LinkedIn</a>
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
