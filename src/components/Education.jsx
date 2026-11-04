import { education } from "../data/portfolio";
import { SectionHeading } from "./common";

export default function Education() {
  return (
    <section className="section education" id="education">
      <div className="container">
        <SectionHeading
          eyebrow="02 — EDUCATION"
          title="My academic"
          highlight="journey."
          description="My academic background has given me a strong foundation in computer science, engineering and problem solving."
        />

        <div className="education-timeline">
          {education.map((item) => (
            <article
              key={item.degree}
              className={`education-card${item.featured ? " featured-education" : ""}`}
            >
              <div className="education-year">{item.year}</div>

              <div className="education-icon">
                <i className={item.icon}></i>
              </div>

              <div className="education-content">
                <div className="education-status">
                  <span></span>
                  {item.status}
                </div>

                <h3>{item.degree}</h3>

                <h4>{item.institution}</h4>

                {item.description && <p>{item.description}</p>}

                <div className="education-details">
                  {item.details.map((detail) => (
                    <div key={detail.label}>
                      <span>{detail.label}</span>
                      <strong>{detail.value}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
