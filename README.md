# DecideAI — AI Decision Support System

An industry-level AI Decision Support System designed to guide professionals through complex decisions using structured frameworks, persistent memory, and live market data.

---

## 🚀 Project Overview

DecideAI acts as a cognitive co-pilot that structures choice evaluation, mitigates emotional bias, and verifies external market factors. This project is laid out as a professional, scalable monorepo.

*   **Frontend**: Built with clean, vanilla HTML5, CSS3, and JavaScript, styled with glassmorphism and deep Slate dark mode.
*   **Backend (Planned)**: Python 3.11 web service using FastAPI, LangChain, Instructor (Pydantic parsing), PostgreSQL, Redis, and Pinecone vector storage.

---

## 📁 Repository Structure

```
ai-decision-support-system/
├── frontend/                     # Static Web App (HTML, CSS, JS)
│   ├── index.html                # Homepage & Interactive Sandbox
│   ├── css/
│   │   ├── variables.css         # Theme tokens (colors, radii, speeds)
│   │   └── style.css             # Main layouts & media query breakpoints
│   └── js/
│       └── app.js                # Core JS logic & Pipeline Simulator
├── backend/                      # FastAPI Python Web Backend (Placeholder)
├── db/                           # Alembic migrations & DB configurations (Placeholder)
├── .gitignore                    # Standard Git exclusions
└── README.md                     # Project documentation
```

---

## 🛠️ Getting Started (Frontend)

To run and view the frontend landing page locally:

1.  Open the folder in your IDE (e.g., VS Code).
2.  Open `frontend/index.html` in your web browser, or host it locally using a server extension (e.g., Live Server in VS Code, or Python `python -m http.server` / Node `npx http-server` from the `frontend/` folder).
3.  Scroll to the **Pipeline Simulator** section, choose a preset, and click **Run Pipeline** to view the live phase execution simulation.
