"""TetherVault 3D — Streamlit wrapper.

Serves the interactive Three.js storefront (index.html) edge-to-edge, filling the
whole viewport so the shop reads as a full-screen experience inside Streamlit.
"""

from pathlib import Path

import streamlit as st

APP_DIR = Path(__file__).parent
HTML_FILE = APP_DIR / "index.html"

st.set_page_config(
    page_title="TetherVault 3D — P2P Exchange Demo",
    page_icon="₮",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# Strip every bit of Streamlit chrome and let the iframe own the viewport.
FULLSCREEN_CSS = """
<style>
  #MainMenu, header, footer, [data-testid="stToolbar"],
  [data-testid="stDecoration"], [data-testid="stStatusWidget"],
  [data-testid="stSidebarCollapsedControl"] {
    display: none !important;
  }
  html, body, .stApp,
  [data-testid="stAppViewContainer"],
  [data-testid="stMain"] {
    height: 100vh !important;
    max-height: 100vh !important;
    overflow: hidden !important;
    background: #060b14 !important;
  }
  .block-container,
  [data-testid="stMainBlockContainer"] {
    padding: 0 !important;
    margin: 0 !important;
    max-width: 100% !important;
    height: 100vh !important;
  }
  [data-testid="stVerticalBlock"],
  [data-testid="stVerticalBlockBorderWrapper"] {
    gap: 0 !important;
    padding: 0 !important;
  }
  iframe {
    display: block !important;
    border: none !important;
    width: 100vw !important;
    height: 100vh !important;
    min-height: 100vh !important;
  }
</style>
"""
st.markdown(FULLSCREEN_CSS, unsafe_allow_html=True)

if not HTML_FILE.exists():
    st.error("index.html is missing from the repository root.")
    st.stop()

# st.iframe (Streamlit 1.5x+) renders local HTML files directly; older versions
# fall back to components.html.
if hasattr(st, "iframe"):
    try:
        st.iframe(HTML_FILE, width="stretch", height="stretch")
    except TypeError:
        st.iframe(HTML_FILE, height=900)
else:
    import streamlit.components.v1 as components

    components.html(HTML_FILE.read_text(encoding="utf-8"), height=900, scrolling=False)
