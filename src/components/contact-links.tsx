"use client";

import { motion } from "motion/react";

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
        <div className="contact-buttons">
            <motion.button
                type="button"
                onClick={openWhatsApp}
                aria-label="Chat with me on WhatsApp"
                className="btn-whatsapp"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
            >
                <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12.031 2C6.495 2 2 6.495 2 12.031c0 1.996.586 3.864 1.602 5.438L2 22l4.672-1.562a10.02 10.02 0 005.359 1.594c5.536 0 10.031-4.495 10.031-10.031S17.567 2 12.031 2zm5.748 14.162c-.244.685-1.22 1.258-1.748 1.334-.51.074-1.155.105-3.328-.804-2.613-1.094-4.298-3.76-4.428-3.935-.13-.175-1.054-1.405-1.054-2.68 0-1.275.666-1.904.903-2.164.237-.26.518-.325.69-.325.173 0 .346.002.497.01.16.008.375-.06.587.45.22.53.75 1.83.815 1.964.065.133.109.29.022.464-.087.174-.13.283-.26.435-.13.152-.274.34-.391.456-.13.13-.266.27-.114.53.152.26.677 1.116 1.455 1.808 1.002.892 1.846 1.168 2.106 1.298.26.13.412.109.564-.065.152-.174.65-.76.824-1.02.174-.26.347-.217.586-.13.239.087 1.517.716 1.777.846.065.108.434.195.498.304.065.108-.179.629-.179 1.314z" />
                </svg>
                Chat on WhatsApp
            </motion.button>

            <motion.button
                type="button"
                onClick={openEmail}
                aria-label="Send me an email"
                className="btn-email"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
            >
                <svg
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                </svg>
                Send Email
            </motion.button>
        </div>
    );
}
