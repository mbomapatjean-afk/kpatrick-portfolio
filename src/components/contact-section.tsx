import { Clock3, Languages, MapPin } from "lucide-react";
import { ContactLinks } from "@/components/contact-links";

const details = [
  {
    icon: MapPin,
    label: "Based in",
    value: "Abidjan, Côte d'Ivoire",
  },
  {
    icon: Clock3,
    label: "Response time",
    value: "Usually within a few hours",
  },
  {
    icon: Languages,
    label: "Languages",
    value: "French & English",
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="contact__inner">
        <div className="contact__head">
          <div className="contact__heading">
            <p className="contact__eyebrow">
              <span className="contact__eyebrow-dot" aria-hidden="true" />
              05 — Contact
            </p>
            <h2 id="contact-title" className="contact__title">
              Let&apos;s build something <span>reliable.</span>
            </h2>
          </div>
          <p className="contact__lead">
            Have a project in mind or a technical question? The best way to reach me
            is directly on WhatsApp or by email. I usually respond within a few hours.
          </p>
        </div>

        <div className="contact__panel">
          <div className="contact__panel-main">
            <div className="contact__status">
              <span className="contact__status-dot" aria-hidden="true" />
              Open to conversations
            </div>
            <h3>Start a conversation.</h3>
            <p className="contact__panel-copy">
              Tell me about the project, the team, or the problem you want to solve.
              I&apos;m always happy to talk through ideas and technical challenges.
            </p>
            <ContactLinks />
          </div>

          <div className="contact__details">
            {details.map(({ icon: Icon, label, value }) => (
              <div className="contact__detail" key={label}>
                <span className="contact__detail-icon" aria-hidden="true">
                  <Icon size={17} strokeWidth={2} />
                </span>
                <div>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
