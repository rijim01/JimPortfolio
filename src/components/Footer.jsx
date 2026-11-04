import { footerLinks } from "../data/portfolio";
import { Logo } from "./common";

export default function Footer() {
  return (
    <footer>
      <div className="container footer-container">
        <div>
          <Logo />

          <p>Building technology. Creating impact.</p>
        </div>

        <div className="footer-links">
          {footerLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <p className="copyright">
          © {new Date().getFullYear()} Rafiul Islam Jim. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
