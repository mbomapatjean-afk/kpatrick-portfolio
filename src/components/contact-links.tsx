"use client";

import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";

/**
 * Contact actions are built at click time so the complete contact details
 * do not need to be rendered as href values in the initial HTML.
 * This is only light obfuscation, not a security boundary.
 */
function openWhatsApp() {
  const countryCode = "225";
  const localNumber = "0747973705";
  const phoneNumber = `${countryCode}${localNumber}`;
  const url = `https://wa.me/${phoneNumber}`;

  // Called synchronously from the click handler to avoid popup blockers.
  window.open(url, "_blank", "noopener,noreferrer");
}

function openEmail() {
  const username = ["konankouadiopatrick"].join("");
  const domain = ["gmail", "com"].join(".");
  const emailAddress = `${username}@${domain}`;

  // Opens the visitor's configured mail application; no server is involved.
  window.location.assign(`mailto:${emailAddress}`);
}

export function ContactLinks() {
  return (
    <div className="contact__actions">
      <button
        type="button"
        onClick={openWhatsApp}
        aria-label="Chat with me on WhatsApp"
        className="contact__action contact__action--whatsapp"
      >
        <MessageCircle size={19} strokeWidth={2.2} aria-hidden="true" />
        <span>Chat on WhatsApp</span>
        <ArrowUpRight
          size={17}
          strokeWidth={2.2}
          className="contact__action-arrow"
          aria-hidden="true"
        />
      </button>

      <button
        type="button"
        onClick={openEmail}
        aria-label="Send me an email"
        className="contact__action contact__action--email"
      >
        <Mail size={19} strokeWidth={2.2} aria-hidden="true" />
        <span>Send Email</span>
        <ArrowUpRight
          size={17}
          strokeWidth={2.2}
          className="contact__action-arrow"
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
