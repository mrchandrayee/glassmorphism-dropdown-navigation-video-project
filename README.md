# Glassmorphism Dropdown — CSS Navigation Menu

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/glassmorphism-dropdown-navigation-video-project/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Runnable recreation of the supplied screen recording (18.43 seconds).

## What is shown
- Heading: **Glassmorphism Dropdown — CSS Navigation Menu**
- Abstract multicolour wave background
- A translucent dark glass navigation bar
- Brand logo on the left
- Explore dropdown with three links: Dark Themes, Glass Effects, UI Patterns
- Showcase and Contact navigation links
- Purple Join Now button
- Dropdown panel appears on hover and click

## Readable source details transcribed from the editor
The visible CSS includes:
- `.scene` dark overlay with `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6))`
- background image with `background-size: cover`, `background-position: center`, `background-attachment: fixed`, `height: 100vh`, and white text
- `.navbar { display: flex; }`
- `.logo span { color: var(--accent); }`
- `.nav-links` uses flex, no list markers, and `gap: 30px`
- `.dropdown-menu` has `border-radius: 12px`, `min-width: 200px`, `padding: 8px`, and `box-shadow: 0 20px 50px rgba(0,0,0,0.5)`
- Hidden dropdown state uses `opacity: 0`, `visibility: hidden`, `transform: translateY(10px)`, and `transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1)`
- `.hero` uses flex column, centered alignment and justification, `height: 80vh`, and centered text
- `.btn` uses `background: var(--accent)`, white text, `padding: 12px 30px`, `border-radius: 8px`, `font-weight: 600`, `margin-top: 0px`, and `transition: 0.3s`
- Button hover uses `filter: brightness(1.2)` and `box-shadow: 0 0 20px rgba(129, 140, 248, 0.4)`

## Run
Extract the ZIP and open `index.html` in Chrome or another modern browser. No npm install or build step is required.

## Files
- `index.html` — page structure and navigation
- `style.css` — glass navbar, dropdown, hero and responsive styles
- `script.js` — click, keyboard and mobile navigation interactions
- `assets/abstract-waves.svg` — local abstract background artwork
- `README.md` — extraction notes and run instructions

## Source fidelity
Visible class names, key CSS values, menu labels and dropdown behavior have been followed. Some code lines are too small, obscured or outside the screen during the recording. The background asset and missing page/interaction code are recreated locally so the project works offline; this is not a byte-for-byte recovery of the original source.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
