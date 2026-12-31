<div align="center">

# Chess Game

An interactive 8x8 browser-based chess board built with **HTML5**, **CSS3**, and **Vanilla JavaScript**, deployed live with zero build tools.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2ea44f?style=for-the-badge)](https://mennashraf1276-cmyk.github.io/Chess---Game/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](./index.html)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](./style.css)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](./script.js)

<a href="https://mennashraf1276-cmyk.github.io/Chess---Game/">
  <img src="./assets/chess-preview.svg" alt="Chess Game Preview" width="100%" />
</a>

[Play Live Demo](https://mennashraf1276-cmyk.github.io/Chess---Game/) · [Project Structure](#project-structure) · [Run Locally](#run-locally) · [Roadmap](#roadmap)

</div>
## Run Locally

```bash
git clone [https://github.com/mennashraf1276-cmyk/Chess---Game.git](https://github.com/mennashraf1276-cmyk/Chess---Game.git)
cd Chess---Game
---

## Overview

**Chess---Game** is a lightweight frontend web project focused on clean board rendering, turn-state management, and instant browser deployment via GitHub Pages. It is structured to be easy to read, inspect, and expand incrementally.

## Current Features

- **8x8 Interactive Board:** Alternating light/dark squares with piece selection state.
- **Turn Tracking:** Alternates active turn indicators between White and Black.
- **Reset Control:** Restores the board to its initial layout in one click.
- **Responsive Layout:** Centered presentation across desktop and smaller viewports.
- **Zero-Build Hosting:** Runs directly from static files on GitHub Pages.

## Tech Stack

| Layer | Technology | Role |
| :--- | :--- | :--- |
| Markup | HTML5 | Board container, turn indicator, and controls (`index.html`) |
| Styling | CSS3 | Grid layout, square theming, and responsive framing (`style.css`) |
| Logic | Vanilla JavaScript | Piece placement, selection state, turn switching, reset (`script.js`) |
| Deployment | GitHub Pages | Automated static hosting from `main` branch |

## Project Structure

```text
Chess---Game/
├── assets/
│   └── chess-preview.svg
├── index.html
├── style.css
├── script.js
└── README.md
