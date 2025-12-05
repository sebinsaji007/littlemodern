<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/11lDZapmkXAmwKa7XHwT4YcoZwgHxxzia

## Run Locally (Next.js)

**Prerequisites:** Node.js (18+ recommended)

1. Install dependencies:
   `npm install`
2. Set environment variables (example): create a `.env.local` and add `GEMINI_API_KEY=your_key_here`
3. Start development server:
   `npm run dev`

Build for production:

1. `npm run build`
2. `npm run start`

Notes:
- This project uses the Next.js App Router (`/app` directory). API routes are under `app/api`.
- Tailwind is included via CDN in the root layout for quick local testing; consider adding a proper PostCSS/Tailwind setup for production.
# littlemodern
