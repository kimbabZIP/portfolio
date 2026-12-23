import { activities } from './data';
import useSeen from './useSeen';

/** 왼쪽 선과 점, 오른쪽 설명. 설명은 화면에 들어올 때 한 번 페이드인한다. */
export default function Timeline() {
  const list = useSeen<HTMLOListElement>();

  return (
    <ol className="timeline" ref={list}>
      {activities.map((a) => (
        <li key={a.when + a.title}>
          <div className="entry">
            <small>{a.when}</small>
            <h3>{a.title}</h3>
            {a.body && <p>{a.body}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
