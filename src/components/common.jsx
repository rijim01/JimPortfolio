/* Small building blocks shared across sections. */

export function ExternalLink({ href, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" {...props}>
      {children}
    </a>
  );
}

export function Logo() {
  return (
    <a href="#home" className="logo">
      <span>RI</span> Jim.
    </a>
  );
}

export function SectionHeading({ eyebrow, title, highlight, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>

      <h2>
        {title} <span>{highlight}</span>
      </h2>

      {description && <p className="heading-description">{description}</p>}
    </div>
  );
}

export function BulletList({ items }) {
  return (
    <ul className="bullet-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

// A tag is a plain string, or { label, href } for a linked tag.
export function TagList({ tags }) {
  return (
    <div className="tag-list">
      {tags.map((tag) =>
        typeof tag === "string" ? (
          <span key={tag}>{tag}</span>
        ) : (
          <span key={tag.label}>
            <ExternalLink href={tag.href} className="tag-link">
              {tag.label}
            </ExternalLink>
          </span>
        )
      )}
    </div>
  );
}
