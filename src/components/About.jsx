import { aboutStats } from "../data/portfolio";
import { ExternalLink, SectionHeading } from "./common";

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <SectionHeading
          eyebrow="01 — ABOUT ME"
          title="Translating complex technology"
          highlight="into stories people rally behind."
        />

        <div className="about-grid">
          <div className="about-text">
            <p className="large-text">
              With a software engineering background, I thrive at the intersection
              of technology, community leadership, and digital growth. I am a
              natural multi-tasker, seamlessly balancing{" "}
              <strong>SaaS product promotion</strong>, rigorous{" "}
              <strong>ML/AI research</strong>, and {" "}
              <strong>event management</strong>.
            </p>

            <p>
              I don't just understand tech; <strong>I market its value</strong>.
              I led university promotional campaigns for the AI SaaS{" "}
              <ExternalLink href="https://echogpt.live/" className="text-accent">
                EchoGPT
              </ExternalLink>
              , pitching directly to students and turning technical features
              into engaging campaigns. I also excel at mobilizing people—founding
              the{" "}
              <ExternalLink
                href="https://www.facebook.com/profile.php?id=61575492503391"
                className="text-accent"
              >
                SEC Career Club
              </ExternalLink>
              , coordinating the <strong>SEC CSE Alumni Association</strong>,
              and leading outreach initiatives that raised{" "}
              <strong>over BDT 500,000</strong>.
            </p>

            <p>
              Backed by <strong>three Q1 AI research papers</strong> currently
              under review, I bring an evidence-first, data-driven approach to
              understanding audiences.
            </p>

            <p className="about-closing">
              <strong className="text-accent">
                I speak tech, I build communities, and I craft marketing
                campaigns that drive engagement.
              </strong>
            </p>
          </div>

          <div className="about-stats">
            {aboutStats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
