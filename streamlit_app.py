"""TetherVault 3D — Streamlit wrapper.

Serves the interactive Three.js storefront (index.html) full-width inside a
Streamlit app so it can be published on Streamlit Community Cloud.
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

# Strip Streamlit chrome so the 3D scene gets the whole viewport.
st.markdown(
    """
    <style>
      #MainMenu, header, footer, [data-testid="stToolbar"],
      [data-testid="stDecoration"], [data-testid="stStatusWidget"] {
        display: none !important;
      }
      .block-container {
        padding: 0 !important;
        margin: 0 !important;
        max-width: 100% !important;
      }
      iframe {
        display: block;
        border: none;
        width: 100% !important;
      }
    </style>
    """,
    unsafe_allow_html=True,
)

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
