# AI Decision Support System — Project Implementation Plan

This document outlines the proposed folder structure and features for the **AI Decision Support System** based on the technical blueprint. 

---

## 1. Proposed Project Folder Structure

To ensure the project is industry-standard, scalable, and clean, we propose a modular monorepo structure. This layout isolates the static/vanilla frontend, the Python/FastAPI backend, database migrations, and development configurations.

```
ai-decision-support-system/
├── frontend/                     # Frontend App (HTML, CSS, JS)
│   ├── index.html                # Entry point (Home Page)
│   ├── css/
│   │   ├── variables.css         # Theme variables (colors, typography, spacing)
│   │   └── style.css             # Main styling, layout, and components
│   ├── js/
│   │   ├── app.js                # Core app controller and route handler
│   │   ├── api.js                # API client (fetches, fetches with JWT, SSE connections)
│   │   └── dashboard.js          # Interactive dashboard and history handlers
│   ├── assets/
│   │   ├── images/               # App illustrations and static graphics
│   │   └── icons/                # SVGs or custom icons for framework cards
│   └── components/               # Custom modular visual elements (if needed)
├── backend/                      # Backend Service (FastAPI, Python 3.11)
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py               # FastAPI application entrypoint
│   │   ├── core/                 # Config, security (Auth0/JWT), database connection
│   │   │   ├── config.py
│   │   │   ├── security.py
│   │   │   └── database.py
│   │   ├── api/                  # API router and endpoints (V1)
│   │   │   ├── router.py
│   │   │   ├── auth.py
│   │   │   ├── decisions.py
│   │   │   ├── reports.py
│   │   │   └── users.py
│   │   ├── models/               # SQLAlchemy Models
│   │   │   ├── user.py
│   │   │   ├── decision.py
│   │   │   ├── option.py
│   │   │   ├── analysis.py
│   │   │   └── report.py
│   │   ├── schemas/              # Pydantic v2 schemas for request/response validation
│   │   │   ├── user.py
│   │   │   ├── decision.py
│   │   │   └── report.py
│   │   └── services/             # Core LLM Reasoning & external integrations
│   │       ├── classifier.py     # zero-shot decision classification
│   │       ├── frameworks.py     # SWOT, Matrix, 10/10/10, Pre-Mortem logic
│   │       ├── rag.py            # Pinecone integration & context retrieval
│   │       ├── enrichment.py     # Alpha Vantage & NewsAPI integration
│   │       ├── advocate.py       # Devil's Advocate adversarial pass
│   │       └── pdf_generator.py  # ReportLab script for styling exports
│   ├── tests/                    # Backend unit and integration tests
│   ├── requirements.txt          # Python dependencies (FastAPI, LangChain, Instructor, etc.)
│   └── Dockerfile                # Docker setup for consistent development/deployment
├── db/                           # Database scripts and migrations
│   └── alembic/                  # Alembic environment and version files
├── docs/                         # Additional blueprints and architecture notes
├── .gitignore                    # standard Git exclusions (node_modules, .env, __pycache__)
├── docker-compose.yml            # Multi-container orchestrator (FastAPI, Postgres, Redis)
└── README.md                     # Project quickstart, setup, and deployment guides
```

---

## 2. Front-End Technology & Aesthetic Stack

To meet your standard of a **professional, industry-level home page** with rich aesthetics, we will implement the following front-end principles using vanilla technologies (no complex compilation steps required):

*   **Aesthetic Theme**: Modern dark mode with **Glassmorphism** styling (semi-transparent backdrops, thin white borders, and soft background glows).
*   **Color Palette**: Premium dark theme featuring deep slate backgrounds, high-contrast cyan/indigo gradients for actions, soft emerald accents for positive states, and amber/coral for warnings or adversarial inputs (e.g., the Devil's Advocate section).
*   **Typography**: Clean, professional sans-serif typography loaded dynamically from Google Fonts (e.g., *Inter* or *Outfit*).
*   **Animations**: CSS transitions for interactive cards, smooth hover scaling, and micro-animations on interactive buttons.

---

## 3. Planned Home Page Sections & Navbar Buttons

The home page will feature a responsive header and multiple detailed sections to demonstrate complete system capability:

### Navbar Buttons (Header)
1.  **Brand Logo**: "DecideAI" / "Decision Co-Pilot" with a custom SVG icon.
2.  **Product Features**: Smooth scrolls to the workflow and USPs section.
3.  **Explore Frameworks**: Navigates to an interactive overview of the decision-making methodologies.
4.  **Pricing Plans**: Scrolls down to the comparison table of Free/Pro/Team tiers.
5.  **Dashboard**: Links to a simulated user decision history and memory portal.
6.  **Login / Register (CTA)**: High-contrast buttons in the top right to simulate the onboarding workflow.

### Main Hero Section
*   **Headline**: "Make Complex Decisions with High Confidence."
*   **Subheadline**: "An AI-powered co-pilot that structures your reasoning, enriches context with live market news, and counters bias before you decide."
*   **CTAs**: Primary "Start New Decision" button and secondary "Watch Walkthrough" button.
*   **Visual Element**: A simulated glassmorphic floating dashboard showing a quick decision snapshot (e.g., "Relocate to London vs. Stay in New York") with options, weights, and confidence percentages.

### Interactive Quick-Input Demo (Try it Live)
*   An embedded chat/input card. Users can select a mock decision scenario (e.g., "Career Move", "Product Pivot", "Personal Investment") or type their own, then click "Analyze" to see a simulated execution of the system's 8-step pipeline:
    1.  *Classifying...* (e.g., "Financial")
    2.  *Generating follow-up questions...*
    3.  *Retrieving historical memory...*
    4.  *Applying SWOT / Decision Matrix...*
    5.  *Running Devil's Advocate Pass...*
    6.  *Generating Report.*

### Core System Workflow (The 8-Step Journey)
*   A responsive step-by-step visual map showing how a raw decision goes from input to a refined final report.
*   Uses cards with modern hover effects to explain:
    1.  *Authentication*
    2.  *Structured Input*
    3.  *Decision Classification*
    4.  *Clarifying Questions*
    5.  *RAG Memory Layer*
    6.  *Framework Application*
    7.  *Devil's Advocate Challenge*
    8.  *PDF Report Export*

### Frameworks Deep-Dive Section
*   An interactive tabbed container showcasing the four primary decision frameworks supported by the engine:
    *   **Weighted Decision Matrix**: How options are ranked based on normalized weights and criteria.
    *   **SWOT Analysis**: A 2x2 grid representing Strengths, Weaknesses, Opportunities, and Threats.
    *   **10/10/10 Rule**: Strategic evaluation of the choice after 10 minutes, 10 months, and 10 years.
    *   **Pre-Mortem Analysis**: Visualizing total failure to identify overlooked vulnerabilities.

### "Generic AI" vs "DecideAI" Comparison Table
*   A stylized comparison matrix demonstrating the core USPs of the application (Memory, Structured Frameworks, Live Data Enrichment, Automated Adversarial Challenger).

### Personal Memory & Dashboard Preview
*   A mock timeline showing a user's past decisions, status badges (e.g., "Resolved", "Active", "Draft"), and how the persistent learning loop improves confidence scores.

### Pricing Cards
*   Cards for **Free**, **Pro ($15/mo)**, and **Team ($49/user/mo)** plans showing billing limits, active frameworks, and custom PDF templates.

### Footer
*   Standard professional footer with copyright, links, and the required AI disclosure warning: *"AI-assisted guidance, not AI-decided outcomes."*

---

## 4. Next Steps

With your approval, we will:
1.  Initialize the project directory structure as proposed above.
2.  Create the frontend files (`frontend/index.html`, `frontend/css/variables.css`, `frontend/css/style.css`, and `frontend/js/app.js`).
3.  Write the complete HTML structure, CSS layouts, and interactive JS behaviors to implement the landing page and simulated quick-input demo.
