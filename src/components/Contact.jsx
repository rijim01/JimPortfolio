import { EMAIL, WHATSAPP_URL } from "../data/portfolio";
import { ExternalLink } from "./common";

export default function Contact() {
  return (
    <section className="cta" id="contact">
      <div className="cta-glow"></div>

      <div className="container cta-container">
        <p className="eyebrow">LET'S CONNECT</p>

        <h2>
          Have an idea?
          <br />
          <span>Let's work on it.</span>
        </h2>

        <p>
          Whether it's a project, collaboration, career opportunity, or simply
          an interesting idea — I'd love to hear from you.
        </p>

        <div className="contact-buttons">
          <ExternalLink
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`}
            className="btn btn-primary"
          >
            <i className="fa-solid fa-envelope"></i> Send Me an Email
          </ExternalLink>

          <ExternalLink href={WHATSAPP_URL} className="btn btn-secondary">
            <i className="fa-brands fa-whatsapp"></i> Chat on WhatsApp
          </ExternalLink>
        </div>
      </div>
    </section>
  );
}
