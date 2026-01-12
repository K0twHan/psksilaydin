# Project Specification: Premium Psychologist Website

## 1. Project Context & Constraints
**ROLE:** You are a Senior Frontend Architect and UI/UX Designer known for winning Awwwards.
**GOAL:** Build a **high-end, modern, and aesthetically sophisticated** website for a Clinical Psychologist in Turkey using **Vite + React**.
**ANTI-PATTERN:** Do NOT build a "generic bootstrap-looking" site. Avoid flat beige backgrounds. Avoid "2010s corporate" styles.

### ⚠️ LEGAL & ETHICAL COMPLIANCE (STRICT)
*Adhere to Turkish Law No. 1219 regarding health advertising.*
- **No Marketing Lingo:** (No "Best", "Guaranteed", "Discount").
- **No Testimonials:** (Illegal).
- **Disclaimer:** Mandatory footer text: *"Bu sitedeki bilgiler bilgilendirme amaçlıdır. Tanı ve tedavi yerine geçmez."*

---

## 2. Technical Stack
- **Build:** Vite
- **Framework:** React + TypeScript
- **Styling:** Tailwind CSS
- **Icons:** `lucide-react` (Use thin strokes).
- **Animation:** `framer-motion` (Parallax scrolling, smooth reveal, stagger children).
- **Utils:** `clsx` or `tailwind-merge` for clean class management.

---

## 3. Design System: "Modern & Premium"

### A. Color Palette (Sophisticated)
- **Background:** Instead of flat colors, use **"Warm Stone" or "Off-White" with subtle gradients.**
  - Base: `#FAFAF9` (Stone-50) or `#F8FAFC` (Slate-50).
  - Surface: Pure White `#FFFFFF` with low opacity borders for cards.
- **Primary Accent:** Muted Earthy Tone or Deep Forest.
  - Example: `#2C3E50` (Dark Slate) for text, `#A3B18A` (Sage) for subtle highlights only.
- **Text:** Never pure black. Use `#1F2937` (Gray-900) for headings, `#4B5563` (Gray-600) for body.

### B. UI Characteristics (The "Pro" Look)
1.  **Glassmorphism:** Use `backdrop-blur-md` and `bg-white/80` for sticky headers and floating cards.
2.  **Typography Hierarchy:**
    - **Headings:** An elegant Serif font (e.g., *Playfair Display* or *Lora*). Large, bold, tracking-tight.
    - **Body:** A clean, geometric Sans-Serif (e.g., *Inter* or *DM Sans*). High readability.
3.  **Borders & Shadows:**
    - Use ultra-thin borders: `border border-stone-200`.
    - Use soft, diffused shadows: `shadow-sm` or custom large soft shadows.
4.  **Whitespace:** Massive padding. Don't cram content. Sections should breathe (`py-24` or `py-32`).

---

## 4. Content & Component Architecture

### A. Navbar (Floating & Blurry)
- **Style:** Fixed at top, transparent with blur effect (`backdrop-blur-md`) on scroll.
- **Content:** Minimalist text logo. Links with a subtle underline hover animation.
- **CTA:** A pill-shaped button ("Randevu Bilgisi"), outlined or soft background.

### B. Hero Section (Impactful)
- **Layout:** Split screen or centered with large typography.
- **Visual:** High-quality image with a soft gradient overlay (to blend with bg). OR a clean typographic hero without image.
- **Typography:** Massive Serif Headline.
  - *Headline:* "Klinik Psikolog [Ad Soyad]"
  - *Sub:* "Bireysel Yetişkin Terapisi & Psikolojik Danışmanlık"

### C. About (Clean Typography)
- **Style:** Magazine editorial layout.
- **Content:**
  - "Lisans: [Üniversite] Psikoloji"
  - "Uzmanlık: Klinik Psikoloji Yüksek Lisans"
  - *Design Note:* Use icons next to credentials but keep them minimal (stroke width 1.5px).

### D. Areas of Expertise (Bento Grid)
- **Layout:** DO NOT use a bullet list. Use a **Grid Layout (Bento Box style)**.
- **Cards:** White cards, slight border, hover effect (lift up + shadow).
- **Items:** "Depresyon", "Anksiyete", "Panik Bozukluk", "Yas Süreci", "İlişki Dinamikleri".

### E. The Process (Accordion or Steps)
- **Style:** Clean accordion with `framer-motion` for opening/closing.
- **Q&A:**
  - "Seans Süresi?" -> "50 Dakika."
  - "Online Terapi?" -> "Mevcuttur."
  - "Gizlilik?" -> "Esastır."

### F. Footer (Minimal)
- **Style:** Dark background section (`bg-stone-900` text-white) to ground the site.
- **Content:** Address, Contact, Legal Disclaimer.

---

## 5. Implementation Instructions
1.  **Setup:** Install fonts (`@fontsource/playfair-display`, `@fontsource/inter`).
2.  **Data:** Create `src/data/content.ts` for all Turkish text.
3.  **Tailwind Config:** Extend the theme to include custom font families.
4.  **Execution:**
    - Create a `Layout` component that handles the smooth scroll and navbar.
    - Build `Hero` with `framer-motion` (text appearing line by line).
    - Ensure `Expertise` uses `grid-cols-1 md:grid-cols-3 gap-6`.