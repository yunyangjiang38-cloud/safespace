<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/df0adbfd-b7c8-47cc-be3c-88364b5ba76c

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` and `EVIDENCE_ENCRYPTION_KEY` in `.env.local` (see `.env.example`)
3. Run the backend API:
   `npm run dev:api`
4. Run the frontend:
   `npm run dev`

## Production (single server)

Build frontend + API:

`npm run build && npm run build:api`

Start API (also serves `dist/`):

`npm run start`

## Docker deploy

1. Create `.env` based on `.env.example`
2. Run:
   `docker compose up -d --build`
