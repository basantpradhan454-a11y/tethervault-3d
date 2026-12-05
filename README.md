# TetherVault 3D — Interactive P2P Exchange Demo

A single-page, interactive 3D "USDT exchange store" built with **Three.js**, **Tailwind CSS** and plain
JavaScript. Two 3D counters (Buy / Sell), floating coins, orbit + zoom controls, a glassmorphism trading
terminal, live rate conversion and a simulated order receipt with QR code.

> **This is a UI demo.** No wallets are connected, no payments are processed and no real funds move.
> Every address, rate and order shown is a placeholder.

## Live app

**Live:** https://basantpradhan454-a11y.github.io/tethervault-3d/

Hosted free on GitHub Pages (static `index.html`, no build step). The Streamlit wrapper in
`streamlit_app.py` is kept for deploying the same page on Streamlit Community Cloud.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole 3D storefront (HTML + CSS + JS, no build step) |
| `streamlit_app.py` | Streamlit wrapper that serves `index.html` full-width |
| `requirements.txt` | Python dependencies for Streamlit Cloud |
| `.streamlit/config.toml` | Theme + server settings for Streamlit |

## Features

- **3D storefront** — Two neon counters, rotating coin ring, floor grid, soft shadows, emissive glow.
- **Orbit controls** — drag to orbit, scroll/pinch to zoom, click a counter to focus it.
- **Buy / Sell desks** — Tab switcher, quick counter buttons, and clicking the 3D desks all stay in sync.
- **Live rate conversion** — Edit the ₹ rate and USDT/INR amounts stay linked both ways.
- **Networks & methods** — TRC20, BEP20, Polygon POS / UPI, IMPS, NEFT-RTGS.
- **Order receipt** — Order ID, 15-minute rate-lock countdown, QR code and copy-to-clipboard address.
- **Day / Neon Night theme** — Swaps the 3D palette and the UI glass treatment.

## Run locally

Open `index.html` directly in a browser, or run the Streamlit version:

```bash
pip install -r requirements.txt
streamlit run streamlit_app.py
```

## Deploy on Streamlit Community Cloud

1. Push this repository to GitHub (public).
2. Go to <https://share.streamlit.io> and sign in with GitHub.
3. **Create app** → *Deploy a public app from GitHub*.
4. Repository: this repo · Branch: `main` · Main file path: `streamlit_app.py`.
5. **Deploy**. First build takes about a minute.

## Tech

Three.js r128 (CDN) · Tailwind CSS (CDN) · Font Awesome 6 · Google Fonts (Inter, Space Grotesk) ·
Streamlit `components.html` for the wrapper.
