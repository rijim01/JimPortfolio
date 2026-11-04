import { projects } from "../data/portfolio";
import useReveal from "../hooks/useReveal";
import { BulletList, ExternalLink, SectionHeading, TagList } from "./common";

const groups = [
  { category: "marketing", label: "Campaigns & Communities" },
  { category: "tech", label: "Tech Projects", compact: true },
];

function ProjectCard({ project, number }) {
  const [ref, revealed] = useReveal();

  return (
    <article
      ref={ref}
      className={`project-card${project.featured ? " featured" : ""}${revealed ? " reveal" : ""}`}
    >
      <div className="project-image">
        {project.image ? (
          <img src={project.image} alt={project.alt} />
        ) : (
          // No image yet: show a branded panel with the project's icon.
          <div className="project-placeholder" aria-hidden="true">
            <i className={project.icon ?? "fa-solid fa-bullhorn"}></i>
          </div>
        )}

        <div className="project-number">{number}</div>
      </div>

      <div className="project-content">
        <p className="project-type">{project.type}</p>

        <h3>{project.title}</h3>

        {project.role && <h4 className="project-role">{project.role}</h4>}

        {project.description && <p>{project.description}</p>}

        {project.bullets && <BulletList items={project.bullets} />}

        <TagList tags={project.tags} />

        {project.link && (
          <ExternalLink href={project.link} className="project-link">
            {project.linkLabel ?? "View Project"} ↗
          </ExternalLink>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section className="section projects" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="04 — SELECTED WORK"
          title="Campaigns, Communities"
          highlight="& Tech Projects."
        />

        {groups.map((group) => {
          const items = projects.filter((p) => p.category === group.category);
          if (items.length === 0) return null;

          return (
            <div className="project-group" key={group.category}>
              <h3 className="project-group-label">{group.label}</h3>

              <div className={`project-grid${group.compact ? " compact" : ""}`}>
                {items.map((project) => (
                  <ProjectCard
                    key={project.title}
                    project={project}
                    number={String(projects.indexOf(project) + 1).padStart(2, "0")}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
