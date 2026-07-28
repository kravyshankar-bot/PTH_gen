# Predict the Fall

A client-neutral pitch demo of the Younion ABM activation concept for the 2026-27 Premier League season.

## Quick start

```bash
npm install
npm run dev
```

Opens at http://localhost:5173

## Deploy to Vercel

1. Push this folder to a new GitHub repo
2. Import at https://vercel.com/new
3. Deploy — Vite auto-detected via `vercel.json`

## Project layout

```
predict-the-fall/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── src/
    ├── main.jsx
    ├── index.css
    └── App.jsx      — entire microsite in one file
```

## What this version is

Client-agnostic pitch prototype. Use it to demo the mechanic to prospects without revealing which clients you've been working with.

- Sole brand attribution reads "A Younion Concept"
- Hosting language is "hosted by your team" (implies client hosts)
- Sydney and Tim Cahill remain as concrete examples — swap for the client's market and preferred analyst once a client engages
- Qualifier questions are generic B2B (cloud environment, tech roadmap, decision authority) — swap for client-relevant motions on engagement

## Customizing for a specific client

When a client engages, three things typically get updated in `src/App.jsx`:

1. **Attribution.** `A YOUNION CONCEPT` becomes `YOUNION × [CLIENT]` in the footer and certificate
2. **Hosting.** `hosted by your team` becomes `hosted by [Client]` — search-replace once
3. **Qualifier.** `QUALIFIERS` array at the top — swap Q1 and Q2 for client-relevant product motions

Location and analyst may also change per market — Sydney/Tim Cahill for AU, Singapore/Fandi Ahmad for SEA, etc.
