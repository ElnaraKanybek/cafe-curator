# Cafe Curator 🥐 ☕️ 
 
By [Elnara Kanybek](https://github.com/ElnaraKanybek)
 
A swipeable cafe-discovery app for anyone who's tired of scrolling through map listings to find somewhere new to study or grab a coffee. Find cafes near you, swipe right to save the ones you like, and come back to your list later.

🔗 **[Live Demo](https://cafe-curator.vercel.app)** · 📸 [Screenshots](#-screenshots)
 
## Overview
- [Why I Built This](#why-i-built-this)
- [Core Functionality](#core-functionality)
- [Tech Stack](#️-tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Webpage Demo](#-screenshots)
- [Troubleshooting](#troubleshooting)
- [Credits](#credits)

## Why I Built This

I'm always looking for new cafes to study at, and map apps make it feel like a chore. I wanted finding one to feel as quick and fun as swiping through cards.

## Core Functionality
 
- **Location-aware search** — requests the user's geolocation and finds cafes within a 3km radius
- **Location caching** — caches coordinates in `localStorage` for 10 minutes to avoid re-prompting on every visit
- **Swipeable cards** — cafes appear as a fanned card stack; swipe right to save, swipe left to skip
- **Persistent saved list** — saved cafes are stored in `localStorage` and viewable anytime via "Show Saved Cafes"
- **Graceful photo fallback** — displays a placeholder image if a cafe has no photo
- **At-a-glance info** — each card shows the cafe's name and rating
## 🛠️ Tech Stack
 
- HTML5 / CSS3
- Vanilla JavaScript
- [Google Places API (New)](https://developers.google.com/maps/documentation/places/web-service/op-overview) — `searchNearby` endpoint for cafe data and photos, proxied through a Vercel serverless function to keep the API key server-side
- [Hammer.js](https://hammerjs.github.io/) for swipe gesture recognition
- Google Fonts — Fraunces & Quicksand
- Vercel (hosting + serverless API route)
## Project Structure
 
```
cafe-curator/
├── api/
│   └── places.js   # Serverless proxy — keeps the Google API key server-side
├── index.html      # Page markup
├── styles.css      # Styles (swipe-stack layout, saved-cafes grid)
└── script.js       # App logic (geolocation, API calls, swipe handling, localStorage)
images/
└── website-demo/
    ├── find-cafes.png
    ├── saved-cafes.png
    └── swiping.gif
```
 
## Getting Started
 
No setup needed — just visit the **[Live Demo](https://cafe-curator.vercel.app)**:
 
1. Click **Find Cafes Near Me** and allow location access.
2. Swipe right to save a cafe, swipe left to skip it.
3. Click **Show Saved Cafes** anytime to see your saved list.

### Run it locally

1. Clone the repo:
   ```bash
   git clone https://github.com/ElnaraKanybek/cafe-curator.git
   cd cafe-curator
   ```
2. Get a Google Places API key with the **Places API (New)** enabled, and add it as an environment variable named `GOOGLE_PLACES_API_KEY`. For example, put it in a `.env` file or set it in Vercel.
3. Run it with the Vercel CLI so the serverless function works:
   ```bash
   npx vercel dev
   ```
 
## ✨ Screenshots
 
**Finding Cafes:**
 
![Finding cafes near you](images/website-demo/find-cafes.png)
 
Cafes near you are shown as a swipeable card stack, complete with photo and rating.
 
**Swiping:**
 
![Swiping to save or skip a cafe](images/website-demo/swiping.gif)
 
Swipe right to save a cafe to your list, or swipe left to skip it.
 
**Saved Cafes:**
 
![Saved cafes grid](images/website-demo/saved-cafes.png)
 
All saved cafes are displayed in a responsive grid with their photo and rating.
 
## Troubleshooting
 
- Make sure location access is allowed in your browser for the site to find nearby cafes.
- If cafes aren't loading, check the browser console — a `400`/`403` from `/api/places` usually means `GOOGLE_PLACES_API_KEY` isn't set correctly in your environment, or the Places API (New) isn't enabled on that key's project.
- Cached location expires after 10 minutes; clear `localStorage` if you want to force a fresh location lookup.
- Saved cafes are stored per-browser via `localStorage` — they won't sync across devices or appear for other visitors.
## Credits
 
Cafe data and photos provided by the [Google Places API](https://developers.google.com/maps/documentation/places/web-service/op-overview). Swipe gestures powered by [Hammer.js](https://hammerjs.github.io/).
