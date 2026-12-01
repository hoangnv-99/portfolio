# NGUYEN VU HOANG
## FULLSTACK DEVELOPER

📞 0964.499.158 · 🎂 1999 · ✉️ ngvhoang6886@gmail.com · 📍 Hanoi
🛠️ TypeScript, NestJS, Next.js, ReactJS, PHP/Laravel, Swoole, PostgreSQL, MySQL, Redis, Docker

---

### OBJECTIVES

Full-stack Developer with 4+ years of experience and 1.5+ years as a Project Manager / Product Owner in Agile/Scrum teams. Combines hands-on development (Laravel, Swoole, ReactJS, Next.js, NestJS) with requirement analysis, scope and backlog management, running sprints (planning, daily, review, retrospective) and team coordination. Led a 6-member team building high-performance tourism portal systems, and delivered real estate and media projects; bridges stakeholders and developers to control scope and ship quality products on schedule.

**Objective:** Seeking a Fullstack Developer or Project Manager / Product Owner role.

### EXPERIENCE

**03/2026 – 11/2026 · DEVELOPER + PRODUCT OWNER**
**DIGITAL SPACE TECHNOLOGY & COMMUNICATIONS JOINT STOCK COMPANY**
*Product Owner (40%)*
- Gathered and analyzed business requirements and agreed scope with stakeholders for two products: Nhadat247 (real estate marketplace with 60,000+ listings) and NetFoto (event photo platform, ~100,000 photos per event).
- Ran Scrum in 2-week sprints on both projects: sprint planning, daily stand-ups, sprint reviews with stakeholder demos, and retrospectives to improve the process after each sprint.
- Managed the Agile workflow in Lark Base: Product Backlog, Product Roadmap and Epics; sprint tracking via Active Sprint, Kanban and Sprint Gantt views; overview dashboards, a goals tracker and automations that keep data and priorities up to date.
- Wrote user stories with acceptance criteria, split them into development + testing tasks, estimated story points on a Fibonacci scale, and planned sprints against each developer's capacity.
- Shaped the core product flows and delivered them in sprint-by-sprint increments: verified listings, e-wallet and VietQR payments, automated image moderation (Nhadat247); selfie photo search, packages and SePay payments (NetFoto).
- Tracked bugs (including recurring ones), managed scope changes between sprints, validated features, coordinated releases, maintained documentation and reported progress to stakeholders.

*Development (60%)*
- Designed a single-codebase Next.js + Payload CMS + PostgreSQL architecture for Nhadat247 with a custom admin panel and RBAC.
- Built the e-wallet and VietQR payments: an idempotent ledger for every balance change, negative-balance protection and a DB trigger blocking balance writes outside the wallet service.
- Async processing with BullMQ/Redis: automated image moderation before listings go live and area price statistics; phone / Google / SSO sign-in, TOTP 2FA and passkeys for the admin panel.
- NetFoto: selfie search with SCRFD + ArcFace via ONNX Runtime on CPU (no external AI APIs); presigned S3 upload pipeline + BullMQ, WebP images via imgproxy + CDN.
- Multi-layer testing (unit / integration / E2E / load), code reviews, bug fixing and post-release performance monitoring.

**04/2024 – 02/2026 · VIETISO JOINT STOCK COMPANY**

*Developer (06/2024 – 01/2025)*
- Developed and implemented features based on requirements from the Technical Manager.
- Built and enhanced travel management modules: tours, hotels, cruises and related services.
- Maintained and supported the company's existing website.

*Developer + Project Manager (02/2025 – 02/2026)*
- **Project Management (40%):** gathered and analyzed requirements from the BA and clarified project scope; created plans, assigned tasks and managed timelines; tracked the development team to meet deadlines; coordinated with departments and partners to deliver with quality.
- **Development (60%):** built core system features; supported code reviews and ensured technical quality before release (testing, bug fixing); helped troubleshoot issues and optimize system performance in operation.

**01/2022 – 12/2023 · FULLSTACK DEVELOPER**
**VIETGOING COMPANY LIMITED**
- Developed and enhanced features based on management requirements.
- Built hotel and tour management modules.
- Customized the website UI and integrated Google Maps.
- Provided support and maintenance for deployed modules.

### PROJECTS

**NETFOTO — FOTO.NETSPACE.VN**
*Event photo platform: find all your photos with a single selfie (built for ~100,000 photos per event)*
Fullstack Developer · 10/2026 – 11/2026 · Team: 3 members
- Four-app pnpm monorepo (public web, CMS, NestJS API, FastAPI ML service); one API image runs as HTTP or worker so each scales independently.
- Selfie search: SCRFD + ArcFace via ONNX Runtime on CPU (no external AI APIs); 512-dim vectors kept in RAM with incremental refresh; consent first (Decree 13/2023), selfies never stored.
- Upload pipeline: presigned POST straight to S3 (pause / resume / retry, SHA-1 duplicate skipping); BullMQ fair interleaving across events with idempotent writes; WebP in 4 sizes via HMAC-signed imgproxy + CDN.
- Watermark editor (text + logo layers, separate portrait / landscape layouts) and event-wide reprocessing with progress, ETA and cancel.
- Packages & payments: quotas, trial, redeem codes, SePay webhook (HMAC) + idempotent reconcile job, referral program.
- Operations: Bull Board, Telegram error alerts, ML pod monitoring, Redis rate limiting; tests with node:test and pytest.
- **Tech:** Next.js, NestJS, FastAPI, TypeScript, Python, PostgreSQL, Prisma, Redis, BullMQ, TailwindCSS, shadcn/ui, Better Auth, InsightFace (ONNX), OpenCV, AWS S3, imgproxy, SePay, Docker

**NHADAT247.VN**
*Verified-listing real estate marketplace with 60,000+ listings nationwide*
Fullstack Developer & Product Owner · 03/2026 – 11/2026 · Team: 7 members
- Analyzed business requirements, agreed scope with stakeholders, managed the backlog and ran sprints following Scrum.
- Designed a single-codebase Next.js + Payload CMS + PostgreSQL architecture with a custom admin panel and RBAC.
- Built the e-wallet and VietQR payments: an idempotent ledger for every balance change, negative-balance protection and a DB trigger blocking balance writes outside the wallet service.
- Async processing with BullMQ/Redis and Payload Jobs: automated image moderation before listings go live, area price statistics.
- Authentication: phone, Google and Thiên Khôi SSO; TOTP 2FA and passkeys for the admin panel; account merging; OpenAI-drafted listing content.
- SEO & performance (SEO-friendly filter URLs, Redis caching); unit / integration / E2E / load testing, code reviews, post-release monitoring.
- **Tech:** Next.js, Payload CMS, PostgreSQL, Redis, BullMQ, TailwindCSS, AWS S3, OpenAI, VietQR, Docker

**VISITNGHEAN.GOV.VN**
*High-performance, SEO-optimized tourism portal system with asynchronous processing*
Project Manager & Fullstack Developer · 02/2025 – 02/2026 · Team: 6 members
- Gathered and analyzed requirements from the BA.
- Planned the project, assigned tasks and managed timelines.
- Coordinated with related teams to deploy and operate the system.
- **Tech:** Core PHP + Swoole, ReactJS, TailwindCSS, AWS S3, Docker

**6 OTHER TOURISM PORTALS: QNTA.VN; DULICHPHUTHO.GOV.VN; DULICHBACNINH.GOV.VN; HPTA.VN; HAIPHONGNEWS.GOV.VN; DUONGLAMVILLAGE.COM**
- Official tourism websites built in collaboration with provincial / local Departments of Tourism.

**CHEFSTORE.VN**
*E-commerce storefront with an admin panel*
Fullstack Developer · 04/2023 – 12/2023
- Built the admin panel: user, product and order management.
- Developed SEO content management features.
- Integrated Zalo live chat and the ViettelPost API for automatic shipping fee calculation.
- Integrated VNPay and MoMo payment gateways.
- Integrated Google reCAPTCHA to prevent spam and bot attacks.
- **Tech:** PHP, HTML, CSS, JavaScript, Bootstrap, ViettelPost, VNPay, MoMo, reCAPTCHA

**TOBILL — EXPENSE.TOBIHUB.IO.VN (PERSONAL PROJECT)**
*Group expense app: log bills, see who owes whom and settle up via VietQR*
Creator & Solo Fullstack Developer · 06/2026 – 11/2026
- Spec-first development: pnpm workspace with NestJS 11 + Next.js 16, Prisma 7 + PostgreSQL, money stored as BigInt minor units (ISO 4217); Docusaurus docs with 15 specs and 13 test-scenario suites.
- Expense-sharing domain: groups, invites, guests without accounts, even / custom per-person splits, net balances per pair.
- Multi-currency & payments: daily Vietcombank exchange-rate cron, VietQR codes, per-creditor SePay HMAC webhooks + 5-minute reconcile job that auto-settles debts.
- AI auto-fill of amounts from a photo or voice via OpenRouter (vision models with fallback) and the Web Speech API.
- Notifications: BullMQ + Redis queue recording each delivery's status, SMTP email, FCM push, in-app notification bell.
- Security & delivery: Better Auth (password, Google OAuth, magic link), helmet, rate limiting; GitHub Actions CI (lint, typecheck, Jest / Supertest) → Vercel + Docker Compose on a VPS behind nginx.
- **Tech:** Next.js, NestJS, TypeScript, PostgreSQL, Prisma, Redis, BullMQ, TailwindCSS, shadcn/ui, TanStack Query, Better Auth, FCM, OpenRouter, VietQR, SePay, Docker, Vercel

### SKILLS

- **Backend:** PHP, Laravel, Swoole, NestJS, Python, FastAPI, Prisma, Payload CMS, BullMQ
- **Frontend:** HTML5, CSS3, JavaScript, TypeScript, ReactJS, Next.js, Tailwind CSS, Bootstrap, shadcn/ui, TanStack Query, Zustand, React Hook Form, Zod
- **Database & Cache:** MySQL, PostgreSQL, Redis
- **Payments & Integrations:** VietQR, SePay, VNPay, MoMo, ViettelPost, OpenAI, OpenRouter, Google Maps, Zalo Live Chat, Firebase Cloud Messaging
- **Auth & Security:** Better Auth, OAuth (Google), Magic link, 2FA TOTP, Passkey (WebAuthn), RBAC
- **Testing & Monitoring:** Jest, Vitest, Playwright, Supertest, pytest, k6, Sentry
- **Cloud & DevOps:** AWS S3, imgproxy, Docker, GitHub Actions, Vercel, nginx
- **Tools:** Git, GitHub, GitLab, Office tools

### EDUCATION

**2017 – 2023 · INFORMATION TECHNOLOGY**
**UNIVERSITY OF TRANSPORT TECHNOLOGY**
- Graduation level: Good
- TOEIC 550
