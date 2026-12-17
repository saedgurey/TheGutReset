import type { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: "Refund Policy — SIBO Protocol Guide",
  description:
    "30-day refund policy for the SIBO Protocol Guide digital PDF.",
};

export default function RefundPolicyPage() {
  const charcoal = "#1E1E1E";
  const offWhite = "#FDFAF6";
  const sage = "#4D7A52";

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: offWhite, color: charcoal, minHeight: "100vh", padding: "80px 20px" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <h1 style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 700, marginBottom: "16px" }}>Refund Policy</h1>
        <p style={{ lineHeight: 1.8, fontSize: "14px", marginBottom: "40px", opacity: 0.7 }}>
          Last updated: December 17, 2026
        </p>

        <section style={{ marginBottom: "32px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "16px", color: sage }}>30-Day Refund Policy</h2>
          <p style={{ lineHeight: 1.8, fontSize: "16px", marginBottom: "16px" }}>
            We want you to feel comfortable trying the SIBO Protocol Guide. Every purchase is covered by a <strong>30-day refund policy</strong>.
          </p>
          <p style={{ lineHeight: 1.8, fontSize: "16px", marginBottom: "16px" }}>
            If you are not satisfied with the guide for any reason, email us within 30 days of your purchase and we will provide a full refund of your purchase price. You do not need to complete any forms or explain your reasons.
          </p>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "16px" }}>How to Request a Refund</h2>
          <p style={{ lineHeight: 1.8, fontSize: "16px" }}>
            Send an email to <a href="mailto:biomeai01@gmail.com" style={{ color: sage, fontWeight: 600 }}>biomeai01@gmail.com</a> within 30 days of your purchase with your order details (the email address used at checkout or your Gumroad order number). We will process the refund to your original payment method. Refunds are handled through Gumroad, so processing time may vary depending on your bank or card provider.
          </p>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "16px" }}>Digital Nature of the Product</h2>
          <p style={{ lineHeight: 1.8, fontSize: "16px" }}>
            The guide is a digital PDF download. Because it is delivered electronically, we cannot revoke access to a file once it has been downloaded. We trust buyers to use this policy fairly.
          </p>
        </section>

        <section style={{ marginBottom: "32px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "16px" }}>Questions</h2>
          <p style={{ lineHeight: 1.8, fontSize: "16px" }}>
            If you have any questions about refunds or your order, email <a href="mailto:biomeai01@gmail.com" style={{ color: sage, fontWeight: 600 }}>biomeai01@gmail.com</a>.
          </p>
        </section>

        <div style={{ marginTop: "60px", paddingTop: "20px", borderTop: "1px solid rgba(0,0,0,0.1)", display: "flex", gap: "20px", flexWrap: "wrap" }}>
          <Link href="/" style={{ fontSize: "14px", color: charcoal, opacity: 0.6, textDecoration: "none" }}>← Back to Home</Link>
          <Link href="/privacy-policy" style={{ fontSize: "14px", color: charcoal, opacity: 0.6, textDecoration: "none" }}>Privacy Policy</Link>
          <Link href="/terms" style={{ fontSize: "14px", color: charcoal, opacity: 0.6, textDecoration: "none" }}>Terms and Conditions</Link>
        </div>
      </div>
    </div>
  );
}
