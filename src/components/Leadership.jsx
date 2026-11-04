import { leadership } from "../data/portfolio";
import useReveal from "../hooks/useReveal";
import { SectionHeading } from "./common";

function LeadershipCard({ item, number }) {
  const [ref, revealed] = useReveal();

  return (
    <article
      ref={ref}
      className={`leadership-card${revealed ? " reveal" : ""}`}
    >
      <div className="leadership-icon">{item.icon}</div>

      <p className="card-number">{number}</p>

      <h3>{item.title}</h3>

      <h4>{item.organization}</h4>

      <p>{item.description}</p>

      <ul>
        {item.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </article>
  );
}

export default function Leadership() {
  return (
    <section className="section leadership" id="leadership">
      <div className="container">
        <SectionHeading
          eyebrow="05 — LEADERSHIP"
          title="Leading people,"
          highlight="not just projects."
          description="Technology is only one part of my journey. I've also built communities, organized programs and led people toward common goals."
        />

        <div className="leadership-grid">
          {leadership.map((item, index) => (
            <LeadershipCard
              key={item.title}
              item={item}
              number={String(index + 1).padStart(2, "0")}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
