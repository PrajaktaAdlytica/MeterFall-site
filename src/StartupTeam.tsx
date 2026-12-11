import "./startup-team.css";
import { useEffect } from "react";

const people = [
  {
    "id": "mai-khanh-tram",
    "name": "Mai Khánh Trâm",
    "role": "Founder, Product",
    "bio": "Shapes how teams review the cost of an agent decision alongside its quality and invoice context."
  },
  {
    "id": "ta-xuan-bao",
    "name": "Tạ Xuân Bảo",
    "role": "Data Engineering",
    "bio": "Works on connecting usage, execution, and billing evidence to the decision it supports."
  }
];

export function StartupTeam({ full = false }: { full?: boolean }) {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!full || !people.some((person) => person.id === id)) return;
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [full]);
  return (
    <section id={full ? undefined : "meet-the-team"} className="startup-team" aria-labelledby="startup-team-title">
      <div className="startup-team-inner">
        <header className="startup-team-head">
          <p className="startup-team-place">Ho Chi Minh City, Vietnam</p>
          {full ? <h1 id="startup-team-title">The people behind MeterFall</h1> : <h2 id="startup-team-title">The people behind MeterFall</h2>}
          <p className="startup-team-lead">Cost attribution and quality review in the same decision record.</p>
          {!full && <a className="startup-team-link" href="/team">View team profiles <span aria-hidden="true">↗</span></a>}
        </header>
        <ul className="startup-team-grid" role="list">
          {people.map((person) => {
            const portrait = (
              <span className="startup-team-photo">
                <img src={"/team-portraits/" + person.id + ".webp"} alt="" width="600" height="750" loading="lazy" decoding="async" />
              </span>
            );
            return (
              <li id={full ? person.id : undefined} key={person.id}>
                {full ? (
                  <article className="startup-team-card" aria-labelledby={person.id + "-name"}>
                    {portrait}
                    <div className="startup-team-copy">
                      <h2 id={person.id + "-name"}>{person.name}</h2>
                      <p className="startup-team-role">{person.role}</p>
                      <p className="startup-team-bio">{person.bio}</p>
                    </div>
                  </article>
                ) : (
                  <a className="startup-team-card" href={"/team#" + person.id}>
                    {portrait}
                    <span className="startup-team-copy">
                      <strong>{person.name}</strong>
                      <span className="startup-team-role">{person.role}</span>
                      <span className="startup-team-arrow" aria-hidden="true">↗</span>
                    </span>
                  </a>
                )}
              </li>
            );
          })}
        </ul>
        <p className="startup-team-note">Illustrative team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
