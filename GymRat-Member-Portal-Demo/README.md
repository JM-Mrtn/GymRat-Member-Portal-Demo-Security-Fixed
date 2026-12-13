# GymRat Paranaque Member Portal — Presentation Demo

A presentation-only website prototype built with patched Next.js 15.5.29, React 19.0.9, TypeScript, Tailwind CSS, and browser local storage. This version deliberately has **no database, no Prisma, no Neon credentials, and no `.env` file** so it can be run locally for a proposal demonstration without database setup.

## Security-updated dependencies

This package pins patched dependencies for the Vercel deployment block:

- Next.js `15.5.29`
- React `19.0.9` and React DOM `19.0.9`
- Sharp `0.35.6`

These replace the vulnerable Next.js `15.3.5` and older React/image-processing packages used by the previous ZIP. See `VERCEL-REDEPLOY.md` for the update and redeployment steps.

## Included demo features

- GymRat Paranaque-branded public homepage with public branch image/logo references.
- Member registration using first name, optional middle name, last name, Philippine mobile number (`09XXXXXXXXX`), and age.
- Phone number is the member login ID. No email address and no generated member number.
- Initial member password is their last name.
- Member dashboard with personal QR code, membership status, and weight history/chart.
- Admin dashboard with member directory, membership status/expiry editing, QR scanner, attendance log, and sample analytics.
- First accepted QR scan records TIME IN; the next accepted scan records TIME OUT.
- The same member QR is blocked for 30 seconds after an accepted scan.
- Camera scanning through the browser, with a manual token field as a fallback.
- Sample accounts and synthetic historical attendance are preloaded for a presentation.

## Demo login credentials

**Staff / Admin**

- Username: `admin`
- Password: `GymratDemo2026!`

**Sample Member**

- Phone / username: `09171234567`
- Password: `santos`

Other sample members are listed in the admin member directory:

- `09981234567` / `reyes`
- `09201234567` / `cruz` (pending membership)

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

No `.env` file, Neon project, PostgreSQL database, Prisma commands, or database initialization is required.

To check TypeScript:

```bash
npm run typecheck
```

To create a production build:

```bash
npm run build
npm run start
```

## How to demonstrate

1. Open `/login` and sign in as the sample member using `09171234567` / `santos`.
2. Open the personal QR code on the member dashboard. For the most convincing demonstration, show it on a phone.
3. On a laptop or second device, open `/login` and sign in as admin using `admin` / `GymratDemo2026!`.
4. Open the admin QR scanner and scan the QR displayed on the phone. The first scan records TIME IN.
5. If the camera is unavailable, use the manual token field with `GYMRAT-DEMO-QR-SANTOS-09171234567`. Attempt another scan immediately; the 30-second duplicate-scan cooldown blocks it.
6. Wait 30 seconds and scan again. It records TIME OUT.
7. Demonstrate member management by changing the pending sample member to ACTIVE.
8. Log in as the member and add a weight entry to update the progress chart.

## Important demo limitations

This is a **mock presentation build**, not a production gym management system:

- All member accounts, sessions, weight entries, and attendance changes are stored in the current browser's `localStorage` only.
- Browser local storage does not synchronize between devices. The preloaded sample accounts are included on every browser, so the sample member QR can be demonstrated on a phone and scanned by an admin on a laptop. A newly registered account on one device will not automatically appear on another device.
- Analytics charts are populated with synthetic sample visits so the dashboard looks complete during the presentation. They are not actual GymRat attendance data.
- Demo passwords are stored locally in plain text. Do not use real member information or real passwords.
- The 30-second cooldown is client-side demo logic and is not secure against manipulation.
- A production system needs a shared database, server-side authentication, password hashing, access controls, audit logging, privacy controls, backups, and verified official GymRat brand assets.

## Images and branding

The project uses public image URLs associated with GymRat Paranaque pages as logo/photo references and falls back to the local SVG mark if the remote logo cannot load. Public image hosts can change or block hotlinking. Before a real launch, ask GymRat management for its approved high-resolution logo and gym photographs.

## Project structure

```text
gymrat-member-portal-demo/
├── app/
│   ├── admin/
│   ├── login/
│   ├── member/
│   ├── register/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
├── lib/demo-store.ts
├── public/gymrat-mark.svg
├── package.json
└── README.md
```
