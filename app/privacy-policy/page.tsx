import type { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: "Privacy Policy — SIBO Protocol Guide",
  description:
    "How the SIBO Protocol Guide handles basic privacy, checkout, email, and analytics information.",
};

export default function PrivacyPolicyPage() {
  const charcoal = "#1E1E1E";
  const offWhite = "#FDFAF6";
  const sage = "#4D7A52";

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: offWhite, color: charcoal, minHeight: "100vh", padding: "80px 20px" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <h1 style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 700, marginBottom: "16px" }}>Privacy Policy</h1>
        <p style={{ lineHeight: 1.8, fontSize: "14px", marginBottom: "40px", opacity: 0.7 }}>
          Last updated: December 17, 2026
        </p>

        <section style={{ marginBottom: "32px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "16px", color: sage }}>Overview</h2>
          <p style={{ lineHeight: 1.8, fontSize: "16px", marginBottom: "16px" }}>
            The SIBO Protocol Guide is a digital educational PDF. This policy explains, in plain terms, what information we handle when you visit this website, purchase the guide, or contact us.
          </p>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "16px" }}>Information We Handle</h2>
          <p style={{ lineHeight: 1.8, fontSize: "16px", marginBottom: "16px" }}>
            <strong>Checkout and purchase:</strong> Payments and PDF delivery are processed by Gumroad. When you buy the guide, Gumroad collects the information needed to complete your order (such as your email address and payment details) under its own privacy policy. We do not receive or store your full payment card details.
          </p>
          <p style={{ lineHeight: 1.8, fontSize: "16px", marginBottom: "16px" }}>
            <strong>Email contact:</strong> If you email us at <a href="mailto:biomeai01@gmail.com" style={{ color: sage, fontWeight: 600 }}>biomeai01@gmail.com</a>, we receive your email address and the contents of your message so we can respond, including for refund or support requests.
          </p>
          <p style={{ lineHeight: 1.8, fontSize: "16px", marginBottom: "16px" }}>
            <strong>Basic analytics:</strong> This website may use basic, privacy-friendly analytics to understand general traffic patterns, such as page views, referring sources, browser type, and approximate region. This information is used in aggregate and is not used to identify you personally.
          </p>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "16px" }}>How Information Is Used</h2>
          <p style={{ lineHeight: 1.8, fontSize: "16px" }}>
            Information is used only to process orders, deliver the PDF, respond to support or refund requests, maintain the website, and understand general usage. We do not sell your personal information.
          </p>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "16px" }}>Sharing</h2>
          <p style={{ lineHeight: 1.8, fontSize: "16px" }}>
            We share information only with service providers that help run the product — such as Gumroad for checkout and delivery, our email provider, and any basic analytics provider — and only as needed for those services. We may also disclose information if required by law.
          </p>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "16px" }}>Cookies &amp; Analytics</h2>
          <p style={{ lineHeight: 1.8, fontSize: "16px" }}>
            This site does not use advertising cookies. Basic analytics, if enabled, may use cookies or similar technologies to measure aggregate traffic. You can block or delete cookies through your browser settings; the site will still be readable.
          </p>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "16px" }}>Retention &amp; Security</h2>
          <p style={{ lineHeight: 1.8, fontSize: "16px" }}>
            Email correspondence is kept only as long as needed to handle your request and meet basic recordkeeping needs. We take reasonable steps to protect information we hold, but no website or email system can be guaranteed to be completely secure.
          </p>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "16px" }}>Your Choices</h2>
          <p style={{ lineHeight: 1.8, fontSize: "16px" }}>
            You may ask to access, correct, or delete personal information we hold about you by emailing <a href="mailto:biomeai01@gmail.com" style={{ color: sage, fontWeight: 600 }}>biomeai01@gmail.com</a>. For information held by Gumroad, please also review Gumroad&apos;s own privacy controls.
          </p>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "16px" }}>Changes to This Policy</h2>
          <p style={{ lineHeight: 1.8, fontSize: "16px" }}>
            We may update this policy from time to time. The &ldquo;Last updated&rdquo; date above will reflect any changes.
          </p>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "16px" }}>Contact</h2>
          <p style={{ lineHeight: 1.8, fontSize: "16px" }}>
            Questions about this policy? Email <a href="mailto:biomeai01@gmail.com" style={{ color: sage, fontWeight: 600 }}>biomeai01@gmail.com</a>.
          </p>
        </section>

        <div style={{ marginTop: "60px", paddingTop: "20px", borderTop: "1px solid rgba(0,0,0,0.1)", display: "flex", gap: "20px", flexWrap: "wrap" }}>
          <Link href="/" style={{ fontSize: "14px", color: charcoal, opacity: 0.6, textDecoration: "none" }}>← Back to Home</Link>
          <Link href="/terms" style={{ fontSize: "14px", color: charcoal, opacity: 0.6, textDecoration: "none" }}>Terms and Conditions</Link>
          <Link href="/refund-policy" style={{ fontSize: "14px", color: charcoal, opacity: 0.6, textDecoration: "none" }}>Refund Policy</Link>
        </div>
      </div>
    </div>
  );
}
