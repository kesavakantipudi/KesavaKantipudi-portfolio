# Kesava Kantipudi Portfolio

Kesava's AI engineering portfolio uses **React**, **Vite**, **Tailwind CSS**, and native CSS motion.

## Overview

This website is a fully responsive developer portfolio that includes:
- **Hero**, **About**, **Skills**, **Projects**, and **Contact** sections
- **Photo gallery** with keyboard controls, swipe gestures, cursor parallax, and optional playback
- **Video introduction** with a movable player, sound controls and a direct YouTube link
- **Light and dark themes** with a saved preference
- **6 featured projects** with GitHub links
- **Social media profiles** (Facebook, Twitter, Instagram, YouTube, LinkedIn, GitHub)
- **Contact form** powered by a Discord webhook through a secure Vercel Function
- **Responsive design** for mobile, tablet, and desktop
- **Prefers-reduced-motion** support for accessibility
- **Local fonts and icons** with licenses in `public/`

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Build-time rendering with React DOM Server
- Font Awesome 6.4.0
- Vercel Function (contact form → Discord webhook)

## Local Setup

1. Install dependencies:

```bash
npm ci
```

2. Start the development server:

```bash
npm run dev
```

3. Open the local URL shown in the terminal (typically `http://localhost:5173`).

## Build and verify

The following commands were tested with Node.js 24. The first test suite runs against the contact handler with a mock webhook. The second checks the generated HTML, links, metadata, and local resources.

```bash
npm test
npm run build
npm run test:build
npm run preview
```

Vite renders the production page into `dist/index.html` and hydrates it in the browser.
The content, navigation, résumé and direct email link are available without JavaScript.
Use the preview URL to review the built site. Vite's development and preview servers only run the frontend.

## Video introduction

The floating player shows a face-centered copy of [My Intro Video](https://youtu.be/JEAEEe984xU)
from `public/intro.mp4` with `public/portraits/intro.webp` as its poster. It starts muted
on arrival. Visitors who prefer reduced motion or block autoplay can press play.
The speaker toggles sound and the bars indicate audible playback. The YouTube link opens
the original recording. Set `VITE_INTRO_VIDEO_SRC` to override the local source.

Drag the move handle anywhere, click to switch sides, or use the arrow keys.
Home restores the bottom-right position. The browser remembers the placement locally.
Escape minimizes the player from its controls. Dismissing it hides it until reload.

## Project Details

- **Author:** Kesava Sai Veerendra Kantipudi
- **Email:** kantipudikesavasaiveerendra@gmail.com
- **GitHub:** https://github.com/kesavakantipudi
- **LinkedIn:** https://www.linkedin.com/in/kesava-kantipudi-00550a291/
- **Location:** Rajahmundry, Andhra Pradesh, India

## Featured Projects

1. **Multi-Task Learning with Gradient Surgery** - TensorFlow + Streamlit
2. **Speech-to-Intent Pipeline** - Real-time NLP processing
3. **Explainable Recommendation System** - SHAP-based transparency
4. **Multimodal RAG System** - Document and image analysis
5. **Sentiment Analysis Platform** - Real-time sentiment processing
6. **Variational Autoencoder Explorer** - Interactive VAE visualization

## Contact Form Setup

The contact form posts to a secure Vercel Function at `/api/contact`, which validates the
submission and forwards it to a Discord channel as an embed. The webhook URL is stored only in
an environment variable and is never exposed to the frontend.

To enable the contact form:

1. Create a Discord webhook for the channel you want notifications in:
   Server Settings → Integrations → Webhooks → New Webhook.
2. Copy the webhook URL and set it as the `DISCORD_WEBHOOK_URL` environment variable:

   - **Local integration testing:** use a serverless function runtime such as `vercel dev` with a private `.env` file. A configured webhook sends real messages. Use `npm test` for offline verification.
   - **Vercel:** add `DISCORD_WEBHOOK_URL` under Project → Settings → Environment Variables
     for the production environment (and preview if desired), then redeploy.

```bash
DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/your_webhook_id/your_webhook_token
```

The endpoint accepts JSON POST requests up to 16 KiB. Both the form and function validate
`name`, `email`, `subject`, and `message`, including a limit of 1,024 characters per field.

## Live Site

[kesavakantipudi.vercel.app](https://kesavakantipudi.vercel.app/)

## Notes

- Original photos are stored in `Images/` and responsive copies in `public/portraits/`.
- The résumé is stored as `Kesava-Kantipudi-Resume.pdf`.
- All project links point to public GitHub repositories
- Edit social links, skills, and projects in `src/portfolio.js`. Keep the profile links in `index.html` in sync.

