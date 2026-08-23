import Icon from "./Icon";
import FadeIn from "./FadeIn";
import { WhatsAppIcon } from "./icons/CustomIcons";
import { contactLinks, whatsappLink } from "../data/portfolioData";

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <h2 className="section-title">
          Get In <span className="accent">Touch</span>
        </h2>

        <div className="contact-grid">
          <div className="contact-links">
            {contactLinks.map((link, i) => {
              const isExternal = link.href.startsWith("http");
              return (
                <FadeIn
                  as="a"
                  key={link.label}
                  href={link.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="contact-item"
                  delay={(i % 4) * 80}
                  style={{ cursor: "pointer", textDecoration: "none" }}
                >
                  {/* Left: platform icon */}
                  <div className="contact-item-icon">
                    <Icon name={link.icon} />
                  </div>

                  {/* Middle: label + value */}
                  <div style={{ flex: 1 }}>
                    <p className="contact-item-label">{link.label}</p>
                    <p className="contact-item-value">{link.value}</p>
                  </div>

                  {/* Right: external link icon only */}
                  <div
                    className="contact-item-action"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      opacity: 0.45,
                      transition: "opacity 0.2s, transform 0.2s",
                    }}
                  >
                    <Icon name="external-link" style={{ width: 20, height: 20 }} />
                  </div>
                </FadeIn>
              );
            })}
          </div>

          <FadeIn as="div" className="contact-cta-box" delay={0}>
            <div className="cta-box-icon">
              <Icon name="user-check" />
            </div>
            <h3>Ready to hire me?</h3>
            <p>
              I'm actively looking for entry-level Software Developer roles where I can contribute
              and grow.
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <WhatsAppIcon width="18" height="18" />
              WhatsApp Me
            </a>
          </FadeIn>
        </div>
      </div>

      <style>{`
        .contact-item {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .contact-item:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
        }
        .contact-item:hover .contact-item-action {
          opacity: 1 !important;
          transform: translateX(3px);
        }
        .contact-item:hover .contact-item-value {
          text-decoration: underline;
          text-underline-offset: 3px;
        }
      `}</style>
    </section>
  );
}