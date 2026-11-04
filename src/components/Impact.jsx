import { impact } from "../data/portfolio";
import useReveal from "../hooks/useReveal";
import { ExternalLink, SectionHeading } from "./common";

function ImpactCard({ item, number }) {
  const [ref, revealed] = useReveal();

  return (
    <article ref={ref} className={`impact-card${revealed ? " reveal" : ""}`}>
      <div className="impact-image">
        <img src={item.image} alt={item.alt} />

        <span>{item.badge}</span>
      </div>

      <div className="impact-content">
        <div className="impact-meta">
          <span>{number}</span>
          <span>{item.category}</span>
        </div>

        <h3>{item.title}</h3>

        <p>{item.description}</p>

        {item.link === "#" ? (
          <a href="#" className="impact-link">
            Read More ↗
          </a>
        ) : (
          <ExternalLink href={item.link} className="impact-link">
            Read More ↗
          </ExternalLink>
        )}
      </div>
    </article>
  );
}

export default function Impact() {
  return (
    <section className="section impact" id="impact">
      <div className="container">
        <SectionHeading
          eyebrow="06 — SOCIAL IMPACT"
          title="Turning empathy"
          highlight="into action."
          description="Some of the work I'm most proud of happened outside the world of code — bringing people together to help others."
        />

        <div className="impact-grid">
          {impact.map((item, index) => (
            <ImpactCard
              key={item.title}
              item={item}
              number={String(index + 1).padStart(2, "0")}
            />
          ))}
        </div>

        <div className="impact-quote">
          <span className="quote-mark">"</span>

          <p>
            Leadership isn't about having the most people following you. It's
            about making it easier for people to believe they can make a
            difference.
          </p>
        </div>
      </div>
    </section>
  );
}
