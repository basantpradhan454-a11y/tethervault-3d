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

- **Character builder** — naam, role (buyer / seller), skin, baal, baal ka rang, kapde, style aur chashma; live 3D preview jo drag se ghumta hai.
- **Walkable bazaar** — joystick (touch) ya WASD / arrow keys se character chalta hai, camera peeche follow karta hai, tap se counter par chala jata hai.
- **Sellers directory** — active sellers, unka rate, network, rating aur doori; ek tap se us counter par pahunch jao.
- **Counter trading** — buy / sell tabs, preset amounts, live INR conversion, network + payment method, order receipt with QR, 15-minute rate lock aur copy-to-clipboard.
- **Mera Counter** — seller role chuno to bazaar mein apna counter banta hai, rate wahin se badal sakte ho.
- **Din / raat** — poora 3D scene (sky, lights, fog) switch hota hai.
- **Full screen** — header ka ⛶ button ya `F`; `Esc` se bahar.

> **Demo bazaar.** Koi wallet connect nahi hota, koi payment nahi hoti, saare rate aur address placeholder hain.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Poora 3D bazaar (HTML + CSS + JS, koi build step nahi) |
| `streamlit_app.py` | Streamlit wrapper jo `index.html` ko full-viewport dikhata hai |
| `requirements.txt` | Streamlit Cloud ke liye dependencies |
| `.streamlit/config.toml` | Streamlit theme + server settings |

## Run locally

`index.html` ko seedha browser mein kholo, ya Streamlit version:

```bash
pip install -r requirements.txt
streamlit run streamlit_app.py
```

## Deploy on Streamlit Community Cloud

1. Repo GitHub par push karo (public).
2. <https://share.streamlit.io> par GitHub se sign in karo.
3. **Create app** → *Deploy a public app from GitHub*.
4. Repository: ye repo · Branch: `main` · Main file path: `streamlit_app.py`.
5. **Deploy**.

## Tech

Three.js r128 · Tailwind CSS · QRCode.js · Google Fonts (Inter, Space Grotesk) · Streamlit `st.iframe`.
