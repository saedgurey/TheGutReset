// Shared site-wide constants for the SIBO Protocol Guide landing page.

// Single checkout URL used by every CTA / buy button. No query parameters.
export const CHECKOUT_URL = "https://saedgurey.gumroad.com/l/sibo-protocol-guide";

export const CONTACT_EMAIL = "biomeai01@gmail.com";
export const GUIDE_TITLE = "SIBO Protocol Guide";
export const GUIDE_PAGE_COUNT = 73;
export const GUIDE_PRICE = "$34";

export type Phase = {
  num: string;
  title: string;
  duration: string;
  desc: string;
  bullets: string[];
};

// Single source of truth for the phase breakdown.
// 4 phases matching the actual 73-page PDF.
export const PHASES: Phase[] = [
  {
    num: "01",
    title: "Foundation",
    duration: "Weeks 1–6",
    desc: "An educational overview of foundational concepts — nutrition, digestion, meal spacing, and nutrient status — framed as topics to discuss with a healthcare provider.",
    bullets: [
      "Nutrition and low-FODMAP anti-inflammatory concepts",
      "Stomach acid and bile-flow background notes",
      "Meal-spacing habits for Migrating Motor Complex (MMC) reading",
      "Biofilm preparation concepts",
      "Nutrient-status topics to discuss with a provider",
    ],
  },
  {
    num: "02",
    title: "Antimicrobials",
    duration: "~8 Weeks",
    desc: "An educational overview of pattern-specific herbal approaches discussed in SIBO literature. This is background information to review with a healthcare provider, not self-directed instructions.",
    bullets: [
      "Pattern-specific herbal approaches discussed in SIBO literature (hydrogen, methane, hydrogen sulfide, and mixed)",
      "Biofilm and binder concepts",
      "Symptom-change notes to track and share with your provider",
      "Motility tracking concepts",
      "Reference tables for timing concepts",
    ],
  },
  {
    num: "03",
    title: "Rebuild",
    duration: "4+ Weeks",
    desc: "Overlaps the final 1–2 weeks of Phase 2 and continues for 4 weeks, covering food reintroduction concepts, microbiome support, and long-term routine planning.",
    bullets: [
      "Probiotic concepts",
      "Staged fiber reintroduction",
      "Resistant starch progression (RS1 → RS3 → RS2)",
      "Long-term routine planning concepts",
      "Progress tracking and symptom logs",
    ],
  },
  {
    num: "04",
    title: "Prevention & Thriving",
    duration: "Ongoing",
    desc: "Long-term routine and motility concepts to revisit if progress stalls — background notes to discuss with a clinician rather than self-directed changes.",
    bullets: [
      "Prokinetic background notes (such as ginger and Iberogast)",
      "Bile-flow context with TUDCA alongside fat-containing meals",
      "4–5 hour meal spacing",
      "12-hour overnight fast",
      "Vagal-tone breathing habits to discuss with a clinician",
    ],
  },
];

export const PHASE_COUNT_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five"];

export const PHASE_COUNT_WORD = PHASE_COUNT_WORDS[PHASES.length] ?? String(PHASES.length);
