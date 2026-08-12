# Cafe Curator 🥐 ☕️  ~
 
By [Elnara Kanybek](https://github.com/ElnaraKanybek)
 
A swipeable cafe-discovery app — find cafes near you and swipe right to save the ones you like.
 
Go to demo: [Webpage Demo](https://github.com/your-username/cafe-curator#-screenshots) (click here)
 
## 🗺️ Overview
 
- [Core Functionality](#core-functionality)
- [Tech Stack](#️-tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Webpage Demo](#-screenshots)
- [Troubleshooting](#troubleshooting)
- [Credits](#credits)
## Core Functionality
 
- 📍 **Location-aware search** — requests the user's geolocation and finds cafes within a 3km radius
- ⏱️ **Location caching** — caches coordinates in `localStorage` for 10 minutes to avoid re-prompting on every visit
- 🃏 **Swipeable cards** — cafes appear as a fanned card stack; swipe right to save, swipe left to skip
- 💾 **Persistent saved list** — saved cafes are stored in `localStorage` and viewable anytime via "Show Saved Cafes"
- 🖼️ **Graceful photo fallback** — displays a placeholder image if a cafe has no photo
- ⭐ **At-a-glance info** — each card shows the cafe's name and rating
## 🛠️ Tech Stack
 
- HTML5 / CSS3
- Vanilla JavaScript
- [Google Places API (New)](https://developers.google.com/maps/documentation/places/web-service/op-overview) — `searchNearby` endpoint for cafe data and photos
- [Hammer.js](https://hammerjs.github.io/) for swipe gesture recognition
- Google Fonts — Fraunces & Quicksand
## Project Structure
 
```
cafe-curator/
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
 
1. Clone the repo:
```
git clone https://github.com/your-username/cafe-curator.git
cd cafe-curator
```
 
2. Get a Google Places API key:
   - Create a project in the [Google Cloud Console](https://console.cloud.google.com/)
   - Enable the **Places API (New)**
   - Generate an API key and restrict it to your domain
3. Add your API key to the top of `script.js`:
```js
const apiKey = "YOUR_API_KEY_HERE";
```
 
4. Serve the project with a local static server, or simply open `index.html` in a browser:
```
npx serve .
```
 
5. Click **Find Cafes Near Me**, allow location access, and start swiping. Click **Show Saved Cafes** anytime to see your saved list.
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
- If cafes aren't loading, check the browser console — a `403`/`404` usually means the API key isn't restricted correctly or the Places API (New) isn't enabled.
- Cached location expires after 10 minutes; clear `localStorage` if you want to force a fresh location lookup.
## Credits
 
Cafe data and photos provided by the [Google Places API](https://developers.google.com/maps/documentation/places/web-service/op-overview). Swipe gestures powered by [Hammer.js](https://hammerjs.github.io/).
 
