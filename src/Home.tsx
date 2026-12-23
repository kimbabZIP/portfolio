import Dial from './Dial';
import Timeline from './Timeline';
import { heroStats } from './data';

export default function Home() {
  return (
    <main id="top">
      <section className="hero">
        <div className="portrait">
          <img
            src="./profile.webp"
            width={1400}
            height={1324}
            alt="유리병 일기 앱 화면을 들어 보이는 박윤수"
          />
        </div>
        <div className="wrap">
          <div className="hero-text">
            <h1>
              사람들이 찾아 쓰고 <br />돈을 내는 앱을 만들었습니다
            </h1>
            <p className="lede">
              개발자 박윤수입니다. 대표작 <b>유리병 일기</b>는 고양이와 대화하면 일기가 되는 앱입니다. 3인 팀을 이끌며
              프로젝트 관리와 Flutter 개발, 수익화를 맡고 있습니다.
            </p>
            <ul className="stats">
              {heroStats.map((s) => (
                <li key={s.label}>
                  <Dial value={s.value} />
                  <span className="stat-label">
                    <b>{s.label}</b>
                    <small>{s.note}</small>
                  </span>
                </li>
              ))}
            </ul>
            <p className="actions">
              <a className="button solid" href="#/bottle-diary">유리병 일기 자세히 보기</a>
            </p>
          </div>
        </div>
      </section>

      <section className="band" id="projects">
        <div className="wrap">
          <h2>대표 프로젝트</h2>
          <div className="projects">
            <article className="project yellow">
              <div className="project-text">
                <h3>유리병 일기</h3>
                <p>고양이와 나눈 대화가 일기가 되는 모바일 앱. 한국, 미국, 일본에 출시해 1만 번 넘게 다운로드됐습니다.</p>
                <a className="button solid" href="#/bottle-diary" aria-label="유리병 일기 자세히 보기">자세히 보기</a>
              </div>
              <img src="./bottle-diary-phone.webp" width={760} height={899} alt="" loading="lazy" />
            </article>
            <article className="project navy">
              <div className="project-text">
                <h3>CSForces</h3>
                <p>교내 알고리즘 대회를 여는 웹 플랫폼. 조선대학교 공식 플랫폼으로 채택돼 대회를 두 번 치렀습니다.</p>
                <a className="button solid" href="#/csforces" aria-label="CSForces 자세히 보기">자세히 보기</a>
              </div>
              <img className="logo" src="./csforces-logo.webp" width={800} height={812} alt="" loading="lazy" />
            </article>
          </div>
        </div>
      </section>

      <section className="band activities" id="activities">
        <div className="wrap">
          <h2>그 외 활동</h2>
          <Timeline />
        </div>
      </section>
    </main>
  );
}
