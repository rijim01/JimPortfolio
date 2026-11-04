import { skillGroups } from "../data/portfolio";

export default function TechStack() {
  return (
    <section className="tech-section">
      <div className="container">
        <p className="tech-label">SKILLS & TOOLS</p>

        <div className="tech-groups">
          {skillGroups.map((group) => (
            <div key={group.label}>
              <p className="tech-group-label">{group.label}</p>

              <div className={`tech-grid${group.featured ? " featured" : ""}`}>
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
