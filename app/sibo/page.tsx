"use client";
import Link from "next/link";
import { useState } from "react";
import CheckoutLink from "../components/CheckoutLink";
import {
  CONTACT_EMAIL,
  GUIDE_PAGE_COUNT,
  GUIDE_PRICE,
  GUIDE_TITLE,
  PHASES,
  PHASE_COUNT_WORD,
} from "../lib/site";

export default function SIBOLandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const symptoms = [
    { icon: "😮‍💨", title: "The Bloat That Never Quits", text: "You look 6 months pregnant by 3pm. Every meal is a gamble, and you've started avoiding going out because of it." },
    { icon: "🧠", title: "Brain Fog & Crushing Fatigue", text: "You can't think straight. You're exhausted before the day begins. Your gut and your mind feel hijacked." },
    { icon: "🚫", title: "Growing Food Intolerances", text: "The list of foods you can't eat keeps growing. You're restricting more, suffering more, enjoying less." },
    { icon: "📋", title: '"Everything Looks Normal"', text: "Doctors say your labs are fine. But you're not fine. It's okay to keep asking questions and seeking clarity." },
    { icon: "🔁", title: "The Symptom Cycle", text: "You've tried antibiotics, probiotics, diets. Things improve briefly, then it all comes crashing back." },
    { icon: "😰", title: "Anxiety About Every Meal", text: "Food used to be joy. Now it's fear. You plan your whole day around what your gut might do next." },
  ];

  const modules = [
    { num: "01", title: "Understanding SIBO & Gas Patterns", desc: "Hydrogen, methane, or hydrogen sulfide? An overview of how gas patterns are described, why they matter, and questions you can bring to a healthcare provider about your symptoms and testing options.", tags: ["Gas Patterns", "Testing Concepts", "Root Causes"] },
    { num: "02", title: "9 Root-Cause Concepts to Explore", desc: "An overview of factors often discussed in gut health literature — MMC function, stomach acid, bile flow, immune health, stress, nutrient status, and coexisting conditions such as hypothyroidism, insulin resistance, celiac disease, and SIFO — with questions to discuss with your provider.", tags: ["Motility", "Bile Flow", "Immunity", "Hormones"] },
    { num: "03", title: `Phase 1: ${PHASES[0].title} (${PHASES[0].duration})`, desc: "An educational overview of foundational concepts — nutrition, low-FODMAP anti-inflammatory ideas, stomach acid and bile-flow background notes, meal-spacing habits for Migrating Motor Complex (MMC) reading, biofilm preparation concepts, and nutrient-status topics — framed as topics to review with a healthcare provider.", tags: ["Nutrition Concepts", "Meal Spacing", "Biofilm Concepts", "Nutrient Status"] },
    { num: "04", title: `Phase 2: ${PHASES[1].title} — Pattern-Matched Concepts`, desc: "An educational overview of pattern-specific herbal approaches discussed in SIBO literature (hydrogen, methane, hydrogen sulfide, and mixed) — including biofilm, binder, symptom-change note, and motility-tracking concepts to review with a healthcare provider.", tags: ["Herbal Concepts", "Biofilm & Binders", "Symptom Notes", "Motility Tracking"] },
    { num: "05", title: `Phase 3: ${PHASES[2].title}`, desc: "Overlaps the final 1–2 weeks of Phase 2 and continues for 4 weeks — covering probiotic concepts, staged fiber reintroduction, resistant starch progression (RS1 → RS3 → RS2), long-term routine planning, and progress tracking.", tags: ["Probiotics", "Fiber Reintroduction", "Resistant Starch", "Progress Tracking"] },
    { num: "06", title: `Phase 4: ${PHASES[3].title}`, desc: "Long-term routine and motility concepts to revisit if progress stalls — including prokinetic background notes, bile-flow context, meal spacing, overnight fasting, and vagal-tone breathing habits to discuss with a clinician.", tags: ["Prokinetics", "Bile Flow", "Meal Spacing", "Vagal Tone"] },
    { num: "07", title: "Supplement Dosing & Timing Reference Tables", desc: "Reference tables covering supplement timing and dosing concepts discussed in the guide — organized in one printable place to review with your healthcare provider. No guessing and no cross-referencing dozens of sources.", tags: ["Quick Reference", "Printable"] },
  ];

  const highlights = [
    { icon: "📐", title: "Clear, Structured Layout", text: "Seven modules organized in a logical sequence — from gas pattern basics through four phases, meal timing, food reintroduction concepts, and long-term maintenance." },
    { icon: "📖", title: "Plain-Language Explanations", text: "Topics such as the migrating motor complex, bile flow, and biofilms are explained in accessible language with a focus on understanding." },
    { icon: "🗒️", title: "Printable Reference & Tracking", text: "Symptom-tracking pages, meal-timing notes, and reference tables you can print or bring to a healthcare appointment." },
    { icon: "💬", title: "Provider Discussion Prompts", text: "Each section frames concepts with questions to discuss with a qualified healthcare provider — so you can ask more informed questions." },
  ];

  const included = [
    `The ${GUIDE_TITLE} — ${GUIDE_PAGE_COUNT}-page educational PDF`,
    `Phase ${PHASES.map(p => Number(p.num)).join(", ").replace(/, (\d+)$/, " & $1")} educational roadmap (${PHASE_COUNT_WORD.toLowerCase()} phases) with week-by-week concepts`,
    "Pattern-specific antimicrobial concepts (hydrogen, methane, hydrogen sulfide, mixed)",
    "Supplement timing & dosing reference tables to review with your provider",
    "Biofilm and die-off concepts explained in plain language",
    "Meal timing concepts, SIBO food lists & food reintroduction concepts",
    "Printable daily tracking system for symptoms + progress",
  ];

  const faqs = [
    { q: "Is this medical advice?", a: "No. This is an educational reference covering SIBO gas patterns, root-cause concepts, meal timing, food reintroduction concepts, and symptom tracking. It is not a diagnosis, treatment plan, or substitute for care from a qualified healthcare provider." },
    { q: "Is this suitable if I haven't had an official SIBO diagnosis?", a: "The guide explains how gas patterns and symptoms are commonly described in SIBO literature, but it does not diagnose anything. It can help you prepare informed questions for a healthcare provider, who can help determine whether testing or treatment is appropriate for you." },
    { q: "Can I use this alongside my doctor's care?", a: "Yes. The guide is designed as a discussion companion, not a replacement for medical care. It outlines dietary, lifestyle, and foundational concepts so you can review them with your provider and decide together what fits your situation." },
    { q: "Does the guide cover relapse?", a: "It includes an overview of root-cause concepts and maintenance habits often discussed in gut health literature — such as motility, meal timing, and bile flow — framed as topics to explore with your healthcare provider if symptoms return." },
    { q: "What format is it in? How do I access it?", a: `It's a ${GUIDE_PAGE_COUNT}-page PDF download with instant access after purchase. Works on any device: phone, tablet, laptop, or desktop. You can read it digitally or print it out. You keep access with no expiry or subscription.` },
    { q: "What is the refund policy?", a: `You have 30 days from purchase to request a full refund. Simply email ${CONTACT_EMAIL} with your order details — no complicated forms. See the Refund Policy for full details.` },
  ];

  const sage = "#4D7A52";
  const sageDark = "#2D5E32";
  const sageMid = "#7A9E7E";
  const sageLight = "#B8D4BB";
  const sageMuted = "#E8F0E9";
  const charcoal = "#2A2A2A";
  const cream = "#F7F3EE";
  const warmWhite = "#FDFAF6";

  return (
    <div className="overflow-x-hidden" style={{ fontFamily: "'DM Sans',sans-serif", background: warmWhite, color: "#3D3D3D" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=DM+Sans:wght@300;400;500;600&display=swap');
        .pf{font-family:'Playfair Display',serif}
        @keyframes fu{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
        .f1{animation:fu .7s .1s ease forwards;opacity:0}
        .f2{animation:fu .7s .25s ease forwards;opacity:0}
        .f3{animation:fu .7s .4s ease forwards;opacity:0}
        .f4{animation:fu .7s .55s ease forwards;opacity:0}
        .f5{animation:fu .7s .7s ease forwards;opacity:0}
        .fb{animation:fu .8s .3s ease forwards;opacity:0}
        .pc:hover{background:rgba(122,158,126,0.1)!important}
        .bp:hover{background:transparent!important;color:${sage}!important}
        .bb:hover{background:${charcoal}!important}
        .bf:hover{background:${sageLight}!important}
        .nl:hover{color:rgba(255,255,255,0.7)!important}
        @media(min-width:1024px){.hg{grid-template-columns:1fr 1fr!important}}
        @media(min-width:640px){.pg{grid-template-columns:repeat(2,1fr)!important}}
        @media(min-width:1024px){.pg{grid-template-columns:repeat(3,1fr)!important}}
      `}</style>

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 sm:px-8 lg:px-10 py-3 sm:py-4"
        style={{ background: "rgba(253,250,246,0.93)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(122,158,126,0.2)" }}>
        <div className="flex items-center gap-6">
          <div className="pf font-bold uppercase tracking-widest hidden sm:block" style={{ fontSize: "clamp(11px,2vw,15px)", color: sage }}>{GUIDE_TITLE}</div>
        </div>
        <div className="flex items-center gap-4">
          <CheckoutLink style={{ background: sage, fontSize: "clamp(10px,1.5vw,13px)", padding: "8px clamp(12px,3vw,22px)", color: "white", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", borderRadius: 2, textDecoration: "none", transition: "background .2s" }}
            onMouseEnter={e => (e.target as HTMLAnchorElement).style.background = sageMid} onMouseLeave={e => (e.target as HTMLAnchorElement).style.background = sage}>Get the Guide →</CheckoutLink>
        </div>
      </nav>

      {/* HERO */}
      <section className="px-5 sm:px-8 lg:px-20 pt-24 sm:pt-28 pb-16 relative overflow-hidden" style={{ background: cream, minHeight: "100svh", display: "flex", alignItems: "center" }}>
        <div className="hg w-full" style={{ display: "grid", gridTemplateColumns: "1fr", gap: "clamp(32px,5vw,60px)", alignItems: "center" }}>
          <div className="absolute pointer-events-none" style={{ top: -200, right: -200, width: 700, height: 700, borderRadius: "50%", background: `radial-gradient(circle,rgba(122,158,126,0.12) 0%,transparent 70%)` }} />

          {/* Left content */}
          <div>
            <div className="f1 flex items-center gap-3 mb-5" style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: sage }}>
              <span style={{ width: 28, height: 1, background: sage, display: "inline-block", flexShrink: 0 }} />The {GUIDE_PAGE_COUNT}-Page Educational Guide
            </div>
            <h1 className="pf font-black leading-[1.08] f2 text-center lg:text-left" style={{ fontSize: "clamp(32px,6vw,64px)", color: charcoal, marginBottom: 20 }}>
              Understand Your Gut.<br /><em style={{ color: sage }}>Learn the Patterns.</em><br />Ask Better Questions.
            </h1>
            <p className="f3 text-center lg:text-left mx-auto lg:mx-0" style={{ fontSize: "clamp(14px,2vw,17px)", lineHeight: 1.75, color: "#444", maxWidth: 480, marginBottom: 28 }}>
              A {GUIDE_PAGE_COUNT}-page educational PDF covering SIBO gas patterns, root-cause concepts, meal timing, food reintroduction concepts, and symptom tracking — written to help you prepare informed questions to discuss with a healthcare provider.
            </p>
            <div className="f4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 flex-wrap">
              <CheckoutLink className="bp w-full sm:w-auto text-center text-white font-semibold tracking-widest uppercase rounded-[2px] no-underline transition-all duration-200"
                style={{ background: sage, border: `2px solid ${sage}`, fontSize: "clamp(11px,1.8vw,14px)", padding: "13px clamp(20px,4vw,36px)" }}>Get the PDF — {GUIDE_PRICE} →</CheckoutLink>
              <span className="cursor-pointer font-medium" style={{ color: "#444", textDecoration: "underline", textUnderlineOffset: 4, fontSize: "clamp(12px,1.8vw,14px)" }}
                onClick={() => document.querySelector("#inside-s")?.scrollIntoView({ behavior: "smooth" })}>See what&apos;s inside</span>
            </div>
            <div className="f5 flex items-center justify-center lg:justify-start gap-4 mt-8">
              <p style={{ fontSize: 13, color: "#444", lineHeight: 1.4 }}><strong style={{ color: charcoal }}>Instant PDF download</strong> · {GUIDE_PAGE_COUNT} pages · {GUIDE_PRICE} one-time payment</p>
            </div>
          </div>

          {/* Book mockup — hidden on mobile, visible md+ */}
          <div className="fb hidden md:flex justify-center items-center">
            <div className="relative" style={{ width: "min(280px,65vw)" }}>
              <div className="absolute" style={{ bottom: -30, left: "50%", transform: "translateX(-50%)", width: "80%", height: 30, background: "radial-gradient(ellipse,rgba(0,0,0,0.18) 0%,transparent 70%)", filter: "blur(8px)" }} />
              <div className="relative overflow-hidden flex flex-col justify-between" style={{ width: "100%", aspectRatio: "6/8", background: `linear-gradient(145deg,${sage} 0%,${sageDark} 100%)`, borderRadius: "4px 12px 12px 4px", padding: "clamp(22px,5vw,36px) clamp(18px,4vw,30px)", boxShadow: `-8px 0 0 rgba(0,0,0,0.15),-10px 4px 20px rgba(0,0,0,0.25),6px 10px 40px rgba(0,0,0,0.3)` }}>
                <div className="absolute inset-0 pointer-events-none" style={{ background: "repeating-linear-gradient(0deg,transparent,transparent 60px,rgba(255,255,255,0.02) 60px,rgba(255,255,255,0.02) 61px)" }} />
                <div className="absolute pointer-events-none" style={{ top: 0, left: 8, bottom: 0, width: 1, background: "rgba(255,255,255,0.08)" }} />
                <div style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.9)", padding: "4px 10px", borderRadius: 2, fontSize: "clamp(7px,1.2vw,9px)", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", alignSelf: "flex-start" }}>{GUIDE_PAGE_COUNT}-Page Guide</div>
                <div className="text-center">
                  <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "clamp(7px,1.2vw,9px)", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>The Complete</div>
                  <div className="pf font-black text-white leading-[1.2]" style={{ fontSize: "clamp(15px,3.5vw,22px)" }}>SIBO<br /><em style={{ color: sageLight }}>Protocol</em><br />Guide</div>
                  <div style={{ fontSize: "clamp(26px,5vw,40px)", marginTop: 10, opacity: 0.2 }}>🌿</div>
                </div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "clamp(7px,1.2vw,9px)", fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", textAlign: "center" }}>{PHASE_COUNT_WORD}-Phase Educational Reference</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PAIN SECTION */}
      <section className="py-14 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-20 text-center" style={{ background: charcoal, color: "white" }}>
        <p className="mx-auto mb-10" style={{ fontSize: "clamp(14px,2vw,20px)", lineHeight: 1.8, color: "rgba(255,255,255,0.72)", maxWidth: 680 }}>
          You&apos;ve had the tests. You&apos;ve tried the diets. You&apos;ve Googled every symptom until 2am. And yet every single morning, you wake up to the same bloating, the same fog, the same exhaustion — wondering if this is just your life now.
        </p>
        <div className="pg grid gap-[2px] mx-auto mb-10" style={{ gridTemplateColumns: "1fr", maxWidth: 920 }}>
          {symptoms.map((s, i) => (
            <div key={i} className="pc text-left p-6 sm:p-7 transition-colors duration-200 cursor-default" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <span className="block mb-3" style={{ fontSize: "clamp(22px,4vw,28px)" }}>{s.icon}</span>
              <h3 className="pf font-bold text-white mb-2" style={{ fontSize: "clamp(14px,1.8vw,17px)" }}>{s.title}</h3>
              <p style={{ fontSize: 13, lineHeight: 1.65, color: "rgba(255,255,255,0.52)" }}>{s.text}</p>
            </div>
          ))}
        </div>
        <p className="pf italic mx-auto" style={{ fontSize: "clamp(17px,3vw,28px)", color: sageLight, maxWidth: 560, lineHeight: 1.5 }}>
          &ldquo;It&apos;s not in your head. If something feels off, write it down — and bring your questions to a healthcare provider.&rdquo;
        </p>
      </section>

      {/* WHAT'S INSIDE */}
      <section id="inside-s" className="py-14 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-20" style={{ background: cream }}>
        <div className="flex items-center gap-3 mb-4" style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: sage }}>
          What you&apos;ll get <span style={{ flex: 1, maxWidth: 48, height: 1, background: sage, display: "inline-block" }} />
        </div>
        <h2 className="pf font-black leading-[1.1] mb-3" style={{ fontSize: "clamp(22px,4vw,52px)", color: charcoal, maxWidth: 580 }}>What&apos;s Inside the {GUIDE_PAGE_COUNT}-Page Guide</h2>
        <p className="mb-10" style={{ fontSize: "clamp(13px,1.8vw,17px)", lineHeight: 1.7, color: "#444", maxWidth: 560 }}>
          A structured educational reference covering gas patterns, root-cause concepts, meal timing, food reintroduction concepts, and symptom tracking — designed to help you have more informed conversations with your healthcare provider.
        </p>
        <div className="flex flex-col">
          {modules.map((m, i) => (
            <div key={i} className="py-6 sm:py-8" style={{ display: "grid", gridTemplateColumns: "40px 1fr", gap: "0 12px", borderTop: "1px solid rgba(122,158,126,0.2)", borderBottom: i === modules.length - 1 ? "1px solid rgba(122,158,126,0.2)" : "none" }}>
              <div className="pf font-bold" style={{ fontSize: 13, color: sage, paddingTop: 3 }}>{m.num}</div>
              <div>
                <h3 className="pf font-bold mb-2" style={{ fontSize: "clamp(14px,2vw,20px)", color: charcoal }}>{m.title}</h3>
                <p style={{ fontSize: "clamp(12px,1.5vw,14px)", lineHeight: 1.65, color: "#444" }}>{m.desc}</p>
                <div className="flex flex-wrap gap-[5px] mt-3">
                  {m.tags.map(t => <span key={t} style={{ background: sageMuted, color: sage, fontSize: "clamp(9px,1.2vw,11px)", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", padding: "3px 9px", borderRadius: 2 }}>{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PHASES */}
      <section className="py-14 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-20 text-white" style={{ background: sage }}>
        <div className="flex items-center gap-3 mb-4" style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>
          <span style={{ width: 48, height: 1, background: "rgba(255,255,255,0.4)", display: "inline-block", flexShrink: 0 }} />The Roadmap
        </div>
        <h2 className="pf font-black leading-[1.1] mb-3" style={{ fontSize: "clamp(22px,4vw,52px)" }}>A {PHASE_COUNT_WORD}-Phase Educational Framework</h2>
        <p className="mb-10" style={{ fontSize: "clamp(13px,1.8vw,17px)", color: "rgba(255,255,255,0.7)", maxWidth: 540, lineHeight: 1.7 }}>
          The guide organizes its educational content into {PHASE_COUNT_WORD.toLowerCase()} phases — from foundational concepts and pattern-matched antimicrobial concepts to food reintroduction and long-term prevention and thriving habits.
        </p>
        <div className="grid gap-[2px]" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))" }}>
          {PHASES.map(ph => (
            <div key={ph.num} className="p-7 sm:p-9" style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)" }}>
              <div className="pf font-black leading-none mb-2" style={{ fontSize: "clamp(34px,6vw,56px)", color: "rgba(255,255,255,0.12)" }}>{ph.num}</div>
              <div className="pf font-bold mb-1" style={{ fontSize: "clamp(16px,2.5vw,22px)" }}>{ph.title}</div>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: sageLight, marginBottom: 14 }}>{ph.duration}</div>
              <p style={{ fontSize: "clamp(12px,1.5vw,14px)", lineHeight: 1.7, color: "rgba(255,255,255,0.65)", marginBottom: 14 }}>{ph.desc}</p>
              <ul className="flex flex-col gap-2">
                {ph.bullets.map(b => <li key={b} className="flex items-start gap-[10px]" style={{ fontSize: 13, color: "rgba(255,255,255,0.75)" }}><span style={{ color: sageLight, flexShrink: 0, marginTop: 1 }}>→</span>{b}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="py-14 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-20" style={{ background: warmWhite }}>
        <h2 className="pf font-black leading-[1.15] mb-10" style={{ fontSize: "clamp(20px,3.5vw,44px)", color: charcoal, maxWidth: 520 }}>
          Designed to Be <em style={{ fontStyle: "italic", color: sage }}>Clear, Organized &amp; Easy to Reference</em>
        </h2>
        <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))" }}>
          {highlights.map((h, i) => (
            <div key={i} className="relative p-6 sm:p-8" style={{ background: cream, border: "1px solid rgba(122,158,126,0.2)" }}>
              <span className="block mb-3" style={{ fontSize: "clamp(22px,4vw,28px)" }}>{h.icon}</span>
              <h3 className="pf font-bold mb-2" style={{ fontSize: "clamp(15px,2vw,19px)", color: charcoal }}>{h.title}</h3>
              <p style={{ fontSize: "clamp(12px,1.8vw,14px)", lineHeight: 1.7, color: "#444" }}>{h.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-14 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-20 text-center" style={{ background: cream }}>
        <div className="flex items-center justify-center gap-3 mb-4" style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: sage }}>
          <span style={{ width: 48, height: 1, background: sage, display: "inline-block" }} />Get Started Today<span style={{ width: 48, height: 1, background: sage, display: "inline-block" }} />
        </div>
        <h2 className="pf font-black leading-[1.1] mb-3" style={{ fontSize: "clamp(20px,4vw,52px)", color: charcoal }}>One Guide. One Payment. Yours to Keep.</h2>
        <p className="mx-auto mb-10" style={{ fontSize: "clamp(13px,1.8vw,17px)", color: "#444", maxWidth: 520, lineHeight: 1.7 }}>Instant PDF download. Start reading right away — and bring your questions to your next healthcare appointment.</p>
        <div className="relative mx-auto text-left w-full" style={{ background: "white", border: `2px solid ${sage}`, maxWidth: 520, padding: "clamp(40px,8vw,56px) clamp(18px,5vw,48px) clamp(28px,5vw,40px)", boxShadow: "0 20px 60px rgba(77,122,82,0.1)" }}>
          <div style={{ position: "absolute", top: -13, left: "50%", transform: "translateX(-50%)", background: sage, color: "white", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", padding: "5px 14px", fontSize: "clamp(7px,1.4vw,10px)", whiteSpace: "nowrap" }}>{GUIDE_PAGE_COUNT}-Page Instant PDF Download</div>
          <div className="text-center mb-7">
            <div className="pf font-black leading-none" style={{ fontSize: "clamp(48px,12vw,72px)", color: charcoal, marginBottom: 6 }}>{GUIDE_PRICE}</div>
            <div style={{ fontSize: "clamp(10px,1.5vw,12px)", color: "#444" }}>One-time payment · Instant PDF download ({GUIDE_PAGE_COUNT} pages) · Yours to keep</div>
          </div>
          <div className="flex flex-col gap-3 mb-7">
            {included.map((item, i) => (
              <div key={i} className="flex items-start gap-3" style={{ fontSize: "clamp(12px,1.8vw,15px)", color: "#3D3D3D" }}>
                <div style={{ width: 22, height: 22, minWidth: 22, background: sageMuted, color: sage, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, marginTop: 1 }}>✓</div>
                <span>{item}</span>
              </div>
            ))}
          </div>
          <CheckoutLink className="bb block w-full text-center text-white font-bold tracking-widest uppercase no-underline rounded-[2px] transition-colors duration-200 mb-4"
            style={{ background: sage, padding: "clamp(12px,2.5vw,18px) 12px", fontSize: "clamp(11px,1.8vw,14px)" }}>Get the {GUIDE_PAGE_COUNT}-Page Guide — {GUIDE_PRICE} →</CheckoutLink>
          <p className="text-center" style={{ fontSize: "clamp(10px,1.5vw,13px)", color: "#444" }}>🔒 &nbsp;30-Day Refund Policy · Secure Checkout</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-20 mx-auto w-full" style={{ background: warmWhite, maxWidth: 820 }}>
        <h2 className="pf font-black mb-8" style={{ fontSize: "clamp(20px,3.5vw,44px)", color: charcoal }}>Questions? Let&apos;s Address Them.</h2>
        {faqs.map((f, i) => (
          <div key={i} className="py-5 sm:py-6 cursor-pointer" style={{ borderTop: "1px solid rgba(122,158,126,0.2)", borderBottom: i === faqs.length - 1 ? "1px solid rgba(122,158,126,0.2)" : "none" }}
            onClick={() => setOpenFaq(openFaq === i ? null : i)}>
            <div className="flex items-start justify-between gap-4">
              <div className="pf font-bold" style={{ fontSize: "clamp(13px,2vw,18px)", color: charcoal }}>{f.q}</div>
              <span className="flex-shrink-0 text-xl" style={{ color: sage }}>{openFaq === i ? "−" : "+"}</span>
            </div>
            {openFaq === i && <p className="mt-3" style={{ fontSize: "clamp(12px,1.8vw,15px)", lineHeight: 1.75, color: "#444" }}>{f.a}</p>}
          </div>
        ))}
      </section>

      {/* FINAL CTA */}
      <section className="py-16 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-20 text-center relative overflow-hidden" style={{ background: charcoal }}>
        <div className="absolute pointer-events-none" style={{ top: -300, left: "50%", transform: "translateX(-50%)", width: 800, height: 600, background: "radial-gradient(circle,rgba(122,158,126,0.15) 0%,transparent 65%)" }} />
        <h2 className="pf font-black leading-[1.1] text-white mx-auto relative mb-5" style={{ fontSize: "clamp(22px,5vw,64px)", maxWidth: 700 }}>
          Understand the Patterns. <em style={{ color: sageLight }}>Prepare Better Questions.</em>
        </h2>
        <p className="relative mx-auto mb-8" style={{ fontSize: "clamp(13px,1.8vw,17px)", lineHeight: 1.75, color: "rgba(255,255,255,0.65)", maxWidth: 520 }}>
          An educational reference you can read at your own pace and bring to your next appointment with a healthcare provider.
        </p>
        <CheckoutLink className="bf inline-block font-bold tracking-widest uppercase no-underline rounded-[2px] transition-colors duration-200 relative mb-4"
          style={{ background: "white", color: charcoal, padding: "clamp(12px,2.5vw,20px) clamp(22px,5vw,52px)", fontSize: "clamp(11px,1.8vw,15px)" }}>Get the PDF — {GUIDE_PRICE} →</CheckoutLink>
        <p className="relative" style={{ fontSize: "clamp(10px,1.5vw,13px)", color: "rgba(255,255,255,0.4)" }}>PDF download · 30-day refund policy · No subscriptions</p>
      </section>

      {/* FOOTER */}
      <footer className="flex flex-col sm:flex-row items-center justify-between gap-4 px-5 sm:px-8 lg:px-20 py-6" style={{ background: "#1A1A1A" }}>
        <div className="pf text-center sm:text-left" style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, letterSpacing: "0.08em" }}>{GUIDE_TITLE}</div>
        <div className="flex flex-wrap justify-center gap-4 sm:gap-7">
          <Link href="/privacy-policy" className="nl no-underline transition-colors duration-200" style={{ color: "rgba(255,255,255,0.3)", fontSize: 12 }}>Privacy Policy</Link>
          <Link href="/terms" className="nl no-underline transition-colors duration-200" style={{ color: "rgba(255,255,255,0.3)", fontSize: 12 }}>Terms and Conditions</Link>
          <Link href="/refund-policy" className="nl no-underline transition-colors duration-200" style={{ color: "rgba(255,255,255,0.3)", fontSize: 12 }}>Refund Policy</Link>
          <a href={`mailto:${CONTACT_EMAIL}`} className="nl no-underline transition-colors duration-200" style={{ color: "rgba(255,255,255,0.3)", fontSize: 12 }}>Contact: {CONTACT_EMAIL}</a>
        </div>
      </footer>
      <div className="text-center px-5 py-4" style={{ background: "#141414", fontSize: 11, color: "rgba(255,255,255,0.18)", lineHeight: 1.6 }}>
        This e-book is for educational purposes only and is not medical advice. Readers should consult a qualified healthcare provider before changing their diet or supplements. Individual results vary.
      </div>
    </div>
  );
}
