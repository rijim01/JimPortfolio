import profileImage from "../assets/protfolio.png";
import cvFile from "../assets/Rafiul-Islam-Jim_CV.pdf";
import { socialLinks, typingWords, WHATSAPP_URL } from "../data/portfolio";
import useTypingEffect from "../hooks/useTypingEffect";
import { ExternalLink } from "./common";

export default function Hero() {
  const typedText = useTypingEffect(typingWords);

  return (
    <section className="hero" id="home">
      <div className="hero-glow glow-one"></div>
      <div className="hero-glow glow-two"></div>

      <div className="container hero-container">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot"></span>
            Open to opportunities & collaborations
          </div>

          <p className="eyebrow">HELLO, I'M</p>

          <h1>
            Rafiul Islam <span>Jim.</span>
          </h1>

          <h2>Tech-Savvy SaaS Growth & Business Development Professional</h2>

          <p className="hero-typing" aria-hidden="true">
            <span className="typing-text">{typedText}</span>
          </p>

          <p className="hero-description">
            I bridge the gap between complex technology and engaging brand
            stories. With a strong foundation in Computer Science and experience
            in SaaS product promotion, I specialize in driving digital growth,
            organizing impactful events, and translating tech concepts into
            community-driven marketing campaigns.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              Explore My Work <span>↗</span>
            </a>

            <a
              href={cvFile}
              download="Rafiul-Islam-Jim_CV.pdf"
              className="btn btn-secondary"
            >
              <i className="fa-solid fa-download"></i> Download CV
            </a>

            <ExternalLink
              href={WHATSAPP_URL}
              className="btn btn-secondary whatsapp-button"
            >
              <i className="fa-brands fa-whatsapp"></i> WhatsApp
            </ExternalLink>
          </div>

          <div className="social-links">
            {socialLinks.map(({ href, label, icon, external }) =>
              external ? (
                <ExternalLink
                  key={label}
                  href={href}
                  aria-label={label}
                  title={label}
                >
                  <i className={icon}></i>
                </ExternalLink>
              ) : (
                <a key={label} href={href} aria-label={label} title={label}>
                  <i className={icon}></i>
                </a>
              ),
            )}
          </div>
        </div>

        <div className="hero-visual">
          <div className="profile-frame">
            <div className="profile-media">
              <img
                src={profileImage}
                alt="Rafiul Islam Jim"
                className="profile-image"
              />

              <div className="profile-overlay"></div>
            </div>

            <div className="floating-card developer-card">
              <div className="floating-icon">&lt;/&gt;</div>

              <div>
                <strong>Technical</strong>
                <small>Marketing</small>
              </div>
            </div>

            <div className="floating-card leadership-badge">
              <div className="floating-icon">★</div>

              <div>
                <strong>Leadership</strong>
                <small>& Impact</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <span></span>
        Scroll to explore
      </div>
    </section>
  );
}
