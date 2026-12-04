import { education, experience } from "../data";
import Desktop98 from "./Desktop98";

const job = experience[0];
const school = education[0];


/* ───────────── Path: degree, Besomi, now ───────────── */

function Path() {
  const stops = [
    {
      when: "Degree",
      title: school.qualification.replace("Bachelor of Science in", "BSc"),
      where: `${school.institution}, ${school.location}`,
      body: <p>{school.description}</p>,
    },
    {
      when: job.dates.replace("–", "to"),
      title: job.role,
      where: `${job.organisation}, ${job.location}`,
      body: (
        <ul className="cs-list">
          {job.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      ),
      current: true,
    },
    {
      when: "Next",
      title: "AI and automation",
      where: "Learning by building",
      body: <p>Tools that cut repetitive work, improve customer experiences and keep information organised.</p>,
    },
  ];
  return (
    <ol className="path">
      {stops.map((s) => (
        <li key={s.title} className={s.current ? "is-current" : ""}>
          <span className="path-node" aria-hidden="true" />
          <p className="path-when">{s.when}</p>
          <h3>{s.title}</h3>
          <p className="path-where">{s.where}</p>
          <div className="path-body">{s.body}</div>
        </li>
      ))}
    </ol>
  );
}

/* ───────────── The About section ───────────── */

export default function AboutIntro() {
  return (
    <>
      <div className="human">
        <h2 id="about-title" className="human-title">
          About me
        </h2>
        <p className="muted human-hint">
          Welcome to my computer. Drag the windows around, close a few, and double-click an icon to open it again.
        </p>
      </div>
      <Desktop98 />
      <h3 className="sub-head">My path</h3>
      <Path />
    </>
  );
}
