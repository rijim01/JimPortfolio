import { achievements } from "../data/portfolio";
import useReveal from "../hooks/useReveal";
import { SectionHeading } from "./common";

function AchievementCard({ item, number }) {
  const [ref, revealed] = useReveal();

  return (
    <div ref={ref} className={`achievement-card${revealed ? " reveal" : ""}`}>
      <span>{number}</span>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </div>
  );
}

export default function Achievements() {
  return (
    <section className="section achievements">
      <div className="container">
        <SectionHeading
          eyebrow="07 — ACHIEVEMENTS"
          title="Milestones along"
          highlight="the way."
        />

        <div className="achievement-grid">
          {achievements.map((item, index) => (
            <AchievementCard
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
