import { experience } from "../data/portfolio";
import useReveal from "../hooks/useReveal";
import { BulletList, SectionHeading, TagList } from "./common";

function TimelineItem({ item }) {
  const [ref, revealed] = useReveal();

  return (
    <div ref={ref} className={`timeline-item${revealed ? " reveal" : ""}`}>
      <div className="timeline-dot"></div>

      <div className="timeline-date">{item.date}</div>

      <div className="timeline-content">
        <h3>{item.title}</h3>

        <h4>{item.organization}</h4>

        <BulletList items={item.bullets} />

        <TagList tags={item.tags} />
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="container">
        <SectionHeading
          eyebrow="03 — EXPERIENCE"
          title="Where I've"
          highlight="grown."
        />

        <div className="timeline">
          {experience.map((item) => (
            <TimelineItem key={item.organization} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
