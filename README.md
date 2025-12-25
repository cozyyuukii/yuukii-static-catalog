
# yuukii. | Text-Only Catalog

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)

**yuukii.** is a minimal, text-only music discovery engine designed for distraction-free browsing and rapid cataloging. It bypasses visual clutter (album art, heavy media) to focus purely on the metadata and the music.

🔗 **Live Demo:** [autumn-tree-61ca.bitwisevault.workers.dev](https://autumn-tree-61ca.bitwisevault.workers.dev)

> ⚠️ **Demo Notice:** This is a **desktop-optimized prototype**. The layout is not currently optimized for mobile devices and is best viewed on a larger screen.

## ⚡ Features

* **Text-Only Interface:** A high-density data view for fast scanning.
* **Infinite Discovery:** Fetches infinite tracks dynamically from Last.fm.
* **Curated Focus Modes:**
    * **🥁 Drum Practice:** Tracks with complex time signatures and technical proficiency (Tool, Porcupine Tree, Snarky Puppy).
    * **🎧 IEM Essentials:** Audiophile tracks for testing In-Ear Monitors (Soundstage, Imaging, Sub-bass).
    * **🇮🇳 Regional:** Curated sets for Malayalam, Hindi (Bollywood), and Indian Fusion.
* **Local Collection:** Save tracks to a browser-based library.
* **Smart Actions:**
    * **Auto-Copy:** Clicking a track copies "Title - Artist" to clipboard.
    * **Quick Links:** Direct access to Spotify and Apple Music searches.

## 🛠 Tech Stack

* **Core:** Semantic HTML5, CSS3, Vanilla JavaScript (ES6+).
* **Styling:** Tailwind CSS (via CDN) + Custom CSS for scrollbars and animations.
* **Icons:** Phosphor Icons.
* **Data:** Last.fm API.

## 📂 Installation

1.  Clone this repository:
    ```bash
    git clone [https://github.com/cozyyuukii/radio-txt.git](https://github.com/cozyyuukii/radio-txt.git)
    ```
2.  Open `index.html` in your web browser.
3.  No build step or server required (runs purely client-side).

## 📝 Configuration

The app uses a set of public Last.fm API keys for demonstration. To use this in production or avoid rate limits, update the `CONFIG` object in `script.js`:

```javascript
const CONFIG = {
    API_KEYS: ['YOUR_API_KEY_HERE'],
    // ...
};

```

---

© 2025 Yuukii. All rights reserved.

```

```
