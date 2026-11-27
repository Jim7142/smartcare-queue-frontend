# SmartCare Queue — Frontend Prototype

**Team:** PulseTech  
**Project:** SmartCare Queue — An AI-Powered Doctor Appointment, Dynamic Queue & Multi-Chamber Management System

A frontend-only interactive prototype for the Aethermind 2026 National Innovation Challenge preliminary submission.

## Important competition-scope note

This repository currently contains **only a static frontend mockup and documentation**. It does not contain a backend, database, payment integration, authentication service, or AI/ML implementation. The displayed doctors, availability, fees, token numbers, and queue estimates are illustrative demo data. Actions are simulated in the browser.

This separation is intentional for the preliminary submission. Follow the official competition rulebook and do not add backend, database, or AI code before the permitted product-building phase.

## Features demonstrated

- Responsive landing page and healthcare service overview
- Doctor search by name, specialty, or location
- Doctor profile and chamber selection
- Appointment form for new and follow-up patients
- Simulated booking confirmation and digital token
- Live queue screen with illustrative ETA
- Doctor-side queue dashboard with demo controls
- Clear demo-data notice

## Tech stack

- React
- Vite
- JavaScript
- CSS
- Lucide React icons

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (usually `http://localhost:5173`).

Create a production build:

```bash
npm run build
npm run preview
```

## Deploy

### Vercel
1. Push this repository to a **public GitHub repository**.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy and test the public URL.

### Netlify
1. Import the public GitHub repository.
2. Build command: `npm run build`.
3. Publish directory: `dist`.
4. Deploy and test the public URL.

## Suggested GitHub repository name

`smartcare-queue-frontend`

## AI and third-party tool disclosure

AI assistance (ChatGPT) was used to help generate and organize parts of the frontend source code, UI copy, and project documentation. The team should review, understand, test, and take responsibility for all submitted code. This prototype uses React, Vite, and Lucide React; see `package.json` for dependencies.

## Team — PulseTech

- Umma Rumman Jim — Team Leader & Project Coordinator
- Sultana Akter — Frontend Developer
- Sumaiya Zaman Urmi — Backend Developer
- Thouhida Yeasmin — Research & Documentation Lead

## Disclaimer

This is a demonstration prototype, not a production healthcare system. Do not enter real patient or payment information.
