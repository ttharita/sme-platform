# SME Diagnostic & Advisory Navigator
### ระบบวิเคราะห์ธุรกิจ SME และแนะนำแนวทางการรับการสนับสนุนเบื้องต้น

> **Prototype for สำนักงานส่งเสริมวิสาหกิจขนาดกลางและขนาดย่อม (สสว. / OSMEP)**

---

## Overview

A polished, production-style web platform that helps Thai SME business owners complete a **9-question Business Model Canvas diagnostic** and receive AI-generated recommendations on which type of internal OSMEP support unit they should contact.

| Feature | Details |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui |
| Animations | Framer Motion |
| Icons | Lucide React |

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
sme_platform/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Landing page
│   ├── assessment/page.tsx # 10-step assessment form
│   ├── review/page.tsx     # Review & confirm
│   ├── result/page.tsx     # AI diagnostic result (showcase page)
│   └── admin/page.tsx      # Admin demo panel
├── components/
│   ├── shared/             # Navbar, Footer
│   └── ui/                 # shadcn/ui components
├── data/
│   ├── questions.ts        # 9 BMC questions + field options
│   ├── departments.ts      # 5 OSMEP support-unit categories
│   ├── keywords.ts         # Keyword-to-category mapping
│   └── sampleSubmissions.ts
├── lib/
│   ├── diagnostic.ts       # Diagnostic engine
│   └── store.ts            # localStorage helpers
└── types/index.ts          # TypeScript types
```

---

## Application Flow

```
/ (Landing) → /assessment (10 steps) → /review → /result
```

---

## Diagnostic Engine

Uses keyword scoring weighted by question importance, maps to 5 issue categories, and generates structured DiagnosticResult JSON — designed for LLM replacement.

**Issue Categories:** finance · marketing_sales · digital_transformation · capability_building · standards_expansion

---

## Future Enhancements

1. **Real LLM Integration** — Replace diagnostic engine with Claude/GPT API call
2. **Real Department Database** — Replace mock data with Supabase/PostgreSQL
3. **PDF Export** — `@react-pdf/renderer` with OSMEP letterhead
4. **Auth & User Accounts** — NextAuth.js, save assessment history
5. **Analytics Dashboard** — Aggregate insights for policy decisions
6. **Case Routing to Staff** — Support ticket creation + case management
7. **Multilingual** — Thai + English via `next-intl`

---

> ⚠️ All department contact information is placeholder data for demonstration only.
> Real contact: **สายด่วน สสว. 1301** | www.sme.go.th
