import type { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: "Terms and Conditions — SIBO Protocol Guide",
  description:
    "Terms and conditions for the SIBO Protocol Guide digital PDF, including delivery, refunds, intellectual property, limitation of liability, and privacy.",
};

export default function TermsPage() {
  const charcoal = "#1E1E1E";
  const offWhite = "#FDFAF6";
  const sage = "#4D7A52";

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: offWhite, color: charcoal, minHeight: "100vh", padding: "80px 20px" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <h1 style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 700, marginBottom: "16px" }}>Terms and Conditions</h1>
        <p style={{ lineHeight: 1.8, fontSize: "14px", marginBottom: "40px", opacity: 0.7 }}>
          Last updated: December 17, 2026
        </p>

        <section style={{ marginBottom: "32px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "16px", color: sage }}>Educational Purpose Only</h2>
          <p style={{ lineHeight: 1.8, fontSize: "16px", marginBottom: "16px" }}>
            The SIBO Protocol Guide is a 73-page educational PDF about SIBO gas patterns, root-cause concepts, meal timing, food reintroduction concepts, and symptom tracking. It is for general educational purposes only and is not medical advice, diagnosis, or treatment.
          </p>
          <p style={{ lineHeight: 1.8, fontSize: "16px" }}>
            Always consult a qualified healthcare provider before changing your diet, supplements, or health routine, and before acting on anything you read in the guide. Individual results vary, and no specific outcome is promised or guaranteed.
          </p>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "16px" }}>Digital Product &amp; Delivery</h2>
          <p style={{ lineHeight: 1.8, fontSize: "16px", marginBottom: "16px" }}>
            The guide is a digital PDF sold as a one-time purchase for $34 (plus any applicable taxes or fees shown at checkout). No physical item is shipped. After payment is confirmed, you receive an instant download link by email and/or on the order confirmation page, processed through Gumroad.
          </p>
          <p style={{ lineHeight: 1.8, fontSize: "16px" }}>
            You are responsible for providing a valid email address at checkout and for downloading and saving the PDF. If you have trouble accessing your download, email <a href="mailto:biomeai01@gmail.com" style={{ color: sage, fontWeight: 600 }}>biomeai01@gmail.com</a>.
          </p>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "16px" }}>Refund Policy</h2>
          <p style={{ lineHeight: 1.8, fontSize: "16px" }}>
            Purchases are covered by a 30-day refund policy. If you are not satisfied, email <a href="mailto:biomeai01@gmail.com" style={{ color: sage, fontWeight: 600 }}>biomeai01@gmail.com</a> with your order details within 30 days of purchase to request a full refund of the purchase price. See the <Link href="/refund-policy" style={{ color: sage, fontWeight: 600 }}>Refund Policy</Link> for full details.
          </p>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "16px" }}>Intellectual Property</h2>
          <p style={{ lineHeight: 1.8, fontSize: "16px" }}>
            The guide and all of its content, text, graphics, and design are owned by the publisher and are protected by copyright and other intellectual property laws. Your purchase grants you a limited, non-transferable license to download and read the PDF for your own personal, non-commercial use.
          </p>
          <p style={{ lineHeight: 1.8, fontSize: "16px" }}>
            You may not copy, reproduce, resell, share, distribute, publish, or create derivative works from the guide, in whole or in part, without prior written permission.
          </p>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "16px" }}>Limitation of Liability</h2>
          <p style={{ lineHeight: 1.8, fontSize: "16px" }}>
            The guide and this website are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis for educational purposes. To the fullest extent permitted by law, the publisher is not liable for any direct, indirect, incidental, or consequential loss or damage arising from your use of, or reliance on, the guide or this website, including decisions you make about your health, diet, or supplements.
          </p>
          <p style={{ lineHeight: 1.8, fontSize: "16px" }}>
            To the fullest extent permitted by law, our total liability for any claim related to your purchase is limited to the amount you paid for the guide.
          </p>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "16px" }}>Privacy &amp; Analytics</h2>
          <p style={{ lineHeight: 1.8, fontSize: "16px" }}>
            We keep privacy handling simple. Checkout and payment are handled by Gumroad under its own privacy policy, and we do not store your full payment card details. If you email us, we use your email address and message only to respond to your request. This website may use basic analytics to measure aggregate traffic, such as page views and general device or browser information. We do not sell personal information. See the <Link href="/privacy-policy" style={{ color: sage, fontWeight: 600 }}>Privacy Policy</Link> for details.
          </p>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "16px" }}>Changes to These Terms</h2>
          <p style={{ lineHeight: 1.8, fontSize: "16px" }}>
            We may update these terms from time to time. Any changes will be posted on this page with an updated date. Continued use of the website or guide after changes are posted means you accept the updated terms.
          </p>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "16px" }}>Contact</h2>
          <p style={{ lineHeight: 1.8, fontSize: "16px" }}>
            Questions about these terms? Email <a href="mailto:biomeai01@gmail.com" style={{ color: sage, fontWeight: 600 }}>biomeai01@gmail.com</a>.
          </p>
        </section>

        <div style={{ marginTop: "60px", paddingTop: "20px", borderTop: "1px solid rgba(0,0,0,0.1)", display: "flex", gap: "20px", flexWrap: "wrap" }}>
          <Link href="/" style={{ fontSize: "14px", color: charcoal, opacity: 0.6, textDecoration: "none" }}>← Back to Home</Link>
          <Link href="/privacy-policy" style={{ fontSize: "14px", color: charcoal, opacity: 0.6, textDecoration: "none" }}>Privacy Policy</Link>
          <Link href="/refund-policy" style={{ fontSize: "14px", color: charcoal, opacity: 0.6, textDecoration: "none" }}>Refund Policy</Link>
        </div>
      </div>
    </div>
  );
}
