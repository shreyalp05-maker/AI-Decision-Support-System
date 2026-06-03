// Main App Script for DecideEasy AI landing page
function initApp() {
  // Theme toggle initialization (run on all pages)
  initThemeToggle();

  // Active navigation link highlighter
  initActiveNavLink();

  // Mobile menu toggle
  initMobileMenu();

  // Simulator page initialization
  if (document.getElementById("demo-decision-input")) {
    initDemoSimulator();
  }

  // Tabs page initialization (runs if tab buttons exist)
  if (document.querySelector(".tab-btn")) {
    initFrameworkTabs();
  }
  
  // Auth pages initialization
  initAuthSlider();
  initPasswordStrengthMeter();
  initFormValidation();
}

// Active Nav Link Highlighter
function initActiveNavLink() {
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  const currentPathClean = currentPath.endsWith(".html") ? currentPath.slice(0, -5) : currentPath;
  
  document.querySelectorAll("nav a").forEach(a => {
    const href = a.getAttribute("href");
    if (!href) return;
    
    const hrefClean = href.endsWith(".html") ? href.slice(0, -5) : href;
    
    // Check if clean paths match or default to index
    const isMatch = hrefClean === currentPathClean || 
                    ((currentPathClean === "" || currentPathClean === "index") && hrefClean === "index");
                    
    if (isMatch) {
      a.classList.add("active");
    } else {
      a.classList.remove("active");
    }
  });
}

// Mobile Menu Toggle
function initMobileMenu() {
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mainNav = document.getElementById('main-nav');
  if (mobileBtn && mainNav) {
    mobileBtn.addEventListener('click', () => {
      const open = mainNav.style.display === 'block';
      mainNav.style.display = open ? '' : 'block';
      mainNav.style.position = 'absolute';
      mainNav.style.top = '80px';
      mainNav.style.left = '0'; mainNav.style.right = '0';
      mainNav.style.background = 'var(--bg-glass)';
      mainNav.style.backdropFilter = 'blur(16px)';
      mainNav.style.padding = '20px 24px';
      mainNav.style.borderBottom = '1px solid var(--border-glass)';
      mainNav.style.zIndex = '99';
      if (mainNav.querySelector('ul')) mainNav.querySelector('ul').style.flexDirection = 'column';
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}

// Theme Toggle Script
function initThemeToggle() {
  const navActions = document.querySelector(".nav-actions");
  if (!navActions) return;

  // Check if a theme toggle button already exists, if not, create it
  let toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) {
    toggleBtn = document.createElement("button");
    toggleBtn.id = "theme-toggle";
    toggleBtn.className = "btn btn-secondary theme-toggle-btn";
    toggleBtn.style.padding = "10px";
    toggleBtn.style.borderRadius = "var(--radius-sm)";
    toggleBtn.style.display = "inline-flex";
    toggleBtn.style.alignItems = "center";
    toggleBtn.style.justifyContent = "center";
    toggleBtn.setAttribute("type", "button");
    toggleBtn.setAttribute("aria-label", "Toggle Dark/Light Mode");
    
    // Insert it before the first child in nav-actions
    navActions.insertBefore(toggleBtn, navActions.firstChild);
  }

  // Check user preference safely
  let currentTheme = null;
  try {
    currentTheme = localStorage.getItem("theme");
  } catch (e) {
    console.warn("localStorage access is restricted:", e);
  }

  if (currentTheme === "dark") {
    document.body.classList.add("dark-theme");
    updateToggleIcon(true);
  } else {
    document.body.classList.remove("dark-theme");
    updateToggleIcon(false);
  }

  toggleBtn.addEventListener("click", () => {
    const isDark = document.body.classList.contains("dark-theme");
    if (isDark) {
      document.body.classList.remove("dark-theme");
      try {
        localStorage.setItem("theme", "light");
      } catch (e) {}
      updateToggleIcon(false);
    } else {
      document.body.classList.add("dark-theme");
      try {
        localStorage.setItem("theme", "dark");
      } catch (e) {}
      updateToggleIcon(true);
    }
  });

  function updateToggleIcon(isDark) {
    if (isDark) {
      // Sun Icon
      toggleBtn.innerHTML = `
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.02.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm1.06-12.37c-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06c.39-.38.39-1.02 0-1.41zm-12.37 12.37c-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06c.39-.38.39-1.02 0-1.41z"/>
        </svg>
      `;
    } else {
      // Moon Icon
      toggleBtn.innerHTML = `
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M12.3 22c5.05 0 9.14-4.1 9.14-9.14 0-3.32-1.77-6.22-4.42-7.85-.35-.22-.8.07-.74.48.64 4.51-.79 9.04-4.02 12.27-3.23 3.23-7.76 4.66-12.27 4.02-.41-.06-.7.39-.48.74C5.16 20.23 8.06 22 12.3 22z"/>
        </svg>
      `;
    }
  }
}

// 1. Framework Tabs Toggle Engine
function initFrameworkTabs() {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-tab");

      // Reset active tabs
      tabButtons.forEach(b => b.classList.remove("active"));
      tabContents.forEach(c => c.classList.remove("active"));

      // Set active
      btn.classList.add("active");
      
      const targetContent = document.getElementById(`tab-${targetId}`);
      if (targetContent) {
        targetContent.classList.add("active");
      }
    });
  });
}

// Preset Data Profiles for Simulation (Tailored for normal people/farmers)
const scenarioPresets = {
  agriculture: {
    input: "Should I plant Wheat or Mustard on my farm this winter season?",
    class: "Farming / Agriculture",
    confidence: "92%",
    framework: "Pros & Cons Comparison",
    logLines: [
      { text: "🌾 Reading details: Winter crop options (Wheat vs. Mustard)...", class: "terminal-indigo" },
      { text: "📅 Checking seasonal weather forecasts for your region...", class: "terminal-indigo" },
      { text: "📈 Checking crop price index trends and market rates...", class: "terminal-cyan" },
      { text: "⚖️ Weighing crop water needs against regional groundwater level estimates...", class: "terminal-indigo" },
      { text: "🧠 Comparing local production costs (seeds, fertilizer, labor)...", class: "terminal-indigo" },
      { text: "🛡️ Risk advisor check: checking sensitivity to winter frost...", class: "terminal-warning" },
      { text: "📋 Preparing your easy-to-read Decision Guide...", class: "terminal-indigo" },
      { text: "✅ Analysis complete. Your Crop Decision Guide is ready below!", class: "terminal-success" }
    ],
    resultHTML: `
      <div style="display: grid; grid-template-columns: 1fr; gap: 24px;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-glass); padding-bottom: 12px; flex-wrap: wrap; gap: 10px;">
          <h3 style="font-size: 18px; font-weight: 700; color: var(--text-primary);">Your Crop Decision Guide</h3>
          <span class="status-badge badge-active">Analysis Complete</span>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px;">
          <div class="metric-card">
            <span style="font-size: 11px; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Best Option</span>
            <div style="font-size: 20px; font-weight: 700; color: var(--success); margin-top: 6px;">Plant Mustard</div>
          </div>
          <div class="metric-card">
            <span style="font-size: 11px; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">AI Match Rating</span>
            <div style="font-size: 24px; font-weight: 800; color: var(--primary); margin-top: 2px;">92%</div>
          </div>
          <div class="metric-card">
            <span style="font-size: 11px; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Water Requirements</span>
            <div style="font-size: 18px; font-weight: 700; color: var(--success); margin-top: 6px;">Low (Saves Water)</div>
          </div>
        </div>

        <div>
          <h4 style="font-size: 13px; font-weight: 700; text-transform: uppercase; color: var(--text-muted); margin-bottom: 12px; letter-spacing: 0.05em;">Options Scoring (Out of 5 Stars)</h4>
          <div style="overflow-x: auto;">
            <table class="matrix-table">
              <thead>
                <tr>
                  <th>Option</th>
                  <th>Profit Potential</th>
                  <th>Water Savings</th>
                  <th>Low Labor Cost</th>
                  <th style="color: var(--primary);">Overall Rating</th>
                </tr>
              </thead>
              <tbody>
                <tr style="background: rgba(46, 125, 50, 0.04);">
                  <td style="font-weight: 600; color: var(--success);">Option A: Plant Mustard</td>
                  <td>⭐⭐⭐⭐⭐ (High Market Price)</td>
                  <td>⭐⭐⭐⭐⭐ (Needs little water)</td>
                  <td>⭐⭐⭐⭐ (Low care needed)</td>
                  <td style="font-weight: 700; color: var(--success);">⭐⭐⭐⭐⭐ (Highly Recommended)</td>
                </tr>
                <tr>
                  <td style="font-weight: 600;">Option B: Plant Wheat</td>
                  <td>⭐⭐⭐ (Average Market Price)</td>
                  <td>⭐⭐ (Needs heavy irrigation)</td>
                  <td>⭐⭐⭐ (Moderate labor)</td>
                  <td style="font-weight: 700; color: var(--text-secondary);">⭐⭐⭐ (Alternative Option)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div style="padding: 16px; border-radius: var(--radius-sm); border: 1px solid rgba(194, 65, 12, 0.25); background: rgba(194, 65, 12, 0.03);">
          <div style="font-size: 13px; font-weight: 700; color: var(--danger); text-transform: uppercase; margin-bottom: 6px; display: flex; align-items: center; gap: 8px;">
            <svg viewBox="0 0 24 24" style="width:16px; height:16px; fill:currentColor;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
            Friendly Critic Alert (What to Watch Out For)
          </div>
          <p style="font-size: 13px; color: var(--text-secondary); line-height: 1.5;">Mustard is a highly profitable, water-saving choice for this season. However, weather alerts show a 30% chance of a late frost in mid-winter, which can harm young mustard pods. <strong>Action Tip:</strong> Plan to plant in early November to allow pods to mature before the cold spikes, and buy crop insurance if available in your area.</p>
        </div>

        <div style="display: flex; justify-content: flex-end; gap: 12px; flex-wrap: wrap;">
          <button class="btn btn-secondary" style="padding: 8px 16px; font-size: 13px;">View Local Weather & Prices</button>
          <button class="btn btn-primary" style="padding: 8px 16px; font-size: 13px; gap:8px;">
            <svg viewBox="0 0 24 24" style="width:14px; height:14px; fill:currentColor;"><path d="M19 12v7H5v-7H3v7c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-7h-2zm-6 .67l2.59-2.58L17 11.5l-5 5-5-5 1.41-1.41L11 12.67V3h2v9.67z"/></svg>
            Download Simple PDF Guide
          </button>
        </div>
      </div>
    `
  },
  equipment: {
    input: "Should I buy a new tractor with a bank loan, or rent one for this harvesting season?",
    class: "Farming Tools / Financial",
    confidence: "88%",
    framework: "Strengths & Risks (SWOT)",
    logLines: [
      { text: "🚜 Analyzing equipment choice: Buying vs. Renting a Tractor...", class: "terminal-indigo" },
      { text: "💵 Calculating total loan interest rate vs. hourly rental costs...", class: "terminal-indigo" },
      { text: "🌾 Estimating total farm crop volume and workdays needed...", class: "terminal-indigo" },
      { text: "⚙️ Assessing maintenance costs and breakdown risks...", class: "terminal-indigo" },
      { text: "📈 Running market value depreciation models for tractors...", class: "terminal-cyan" },
      { text: "🛡️ Risk checks: checking monthly cash flow strain during off-seasons...", class: "terminal-warning" },
      { text: "📋 Generating clear comparative summaries...", class: "terminal-indigo" },
      { text: "✅ Analysis complete. Your Equipment Decision Guide is ready!", class: "terminal-success" }
    ],
    resultHTML: `
      <div style="display: grid; grid-template-columns: 1fr; gap: 24px;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-glass); padding-bottom: 12px; flex-wrap: wrap; gap: 10px;">
          <h3 style="font-size: 18px; font-weight: 700; color: var(--text-primary);">Tractor Purchase Decision Guide</h3>
          <span class="status-badge badge-active">Analysis Complete</span>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px;">
          <div class="metric-card">
            <span style="font-size: 11px; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Best Option</span>
            <div style="font-size: 20px; font-weight: 700; color: var(--success); margin-top: 6px;">Rent for this Season</div>
          </div>
          <div class="metric-card">
            <span style="font-size: 11px; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Confidence Rating</span>
            <div style="font-size: 24px; font-weight: 800; color: var(--primary); margin-top: 2px;">88%</div>
          </div>
          <div class="metric-card">
            <span style="font-size: 11px; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Cash Flow Safety</span>
            <div style="font-size: 18px; font-weight: 700; color: var(--success); margin-top: 6px;">Very Safe (No Debt)</div>
          </div>
        </div>

        <div>
          <h4 style="font-size: 13px; font-weight: 700; text-transform: uppercase; color: var(--text-muted); margin-bottom: 12px; letter-spacing: 0.05em;">Strengths & Risks Summary</h4>
          <div class="swot-grid">
            <div class="swot-cell strengths">
              <div class="swot-title">Strengths of Renting</div>
              <ul class="swot-list">
                <li>• No high bank loan debt interest</li>
                <li>• No maintenance or repair costs</li>
                <li>• Pay only for days you use the machine</li>
              </ul>
            </div>
            <div class="swot-cell weaknesses">
              <div class="swot-title">Weaknesses of Renting</div>
              <ul class="swot-list">
                <li>• Tractor might not be available on peak demand days</li>
                <li>• You don't own the tractor asset at the end</li>
              </ul>
            </div>
            <div class="swot-cell opportunities">
              <div class="swot-title">Opportunities of Renting</div>
              <ul class="swot-list">
                <li>• Keep your savings cash in hand for seeds and diesel</li>
                <li>• Can rent newer models with better fuel savings</li>
              </ul>
            </div>
            <div class="swot-cell threats">
              <div class="swot-title">Risks of Renting</div>
              <ul class="swot-list">
                <li>• High rental price surges during harvest peaks</li>
                <li>• Depend on rental provider's schedule</li>
              </ul>
            </div>
          </div>
        </div>

        <div style="padding: 16px; border-radius: var(--radius-sm); border: 1px solid rgba(194, 65, 12, 0.25); background: rgba(194, 65, 12, 0.03);">
          <div style="font-size: 13px; font-weight: 700; color: var(--danger); text-transform: uppercase; margin-bottom: 6px; display: flex; align-items: center; gap: 8px;">
            <svg viewBox="0 0 24 24" style="width:16px; height:16px; fill:currentColor;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
            Friendly Critic Alert (What to Watch Out For)
          </div>
          <p style="font-size: 13px; color: var(--text-secondary); line-height: 1.5;">Renting is the safest financial path as buying new creates heavy monthly payments during non-earning winter months. However, to avoid harvest delays, you must <strong>book the rental tractor 3-4 weeks in advance</strong> with a written contract. Do not rely on verbal agreements during peak season.</p>
        </div>

        <div style="display: flex; justify-content: flex-end; gap: 12px; flex-wrap: wrap;">
          <button class="btn btn-secondary" style="padding: 8px 16px; font-size: 13px;">View Rental Directory</button>
          <button class="btn btn-primary" style="padding: 8px 16px; font-size: 13px; gap:8px;">
            <svg viewBox="0 0 24 24" style="width:14px; height:14px; fill:currentColor;"><path d="M19 12v7H5v-7H3v7c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-7h-2zm-6 .67l2.59-2.58L17 11.5l-5 5-5-5 1.41-1.41L11 12.67V3h2v9.67z"/></svg>
            Download Simple PDF Guide
          </button>
        </div>
      </div>
    `
  },
  solar: {
    input: "Should I install solar water pumps for irrigation or continue using my diesel pumps?",
    class: "Energy / Capital Expense",
    confidence: "85%",
    framework: "Time Horizon Test (10/10/10)",
    logLines: [
      { text: "☀️ Analyzing energy transition: Solar Pumps vs. Diesel Pumps...", class: "terminal-indigo" },
      { text: "💰 Estimating upfront solar installation costs & government subsidies...", class: "terminal-indigo" },
      { text: "⛽ Fetching current regional diesel prices and price trends...", class: "terminal-cyan" },
      { text: "⚙️ Assessing daily sunshine hours vs. irrigation water volume needed...", class: "terminal-indigo" },
      { text: "⏳ Calculating break-even point from monthly fuel savings...", class: "terminal-indigo" },
      { text: "🛡️ Risk checks: checking battery replacement cycle costs (5-year mark)...", class: "terminal-warning" },
      { text: "📋 Structuring analysis into short, medium, and long-term views...", class: "terminal-indigo" },
      { text: "✅ Analysis complete. Your Solar Irrigation Guide is ready!", class: "terminal-success" }
    ],
    resultHTML: `
      <div style="display: grid; grid-template-columns: 1fr; gap: 24px;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-glass); padding-bottom: 12px; flex-wrap: wrap; gap: 10px;">
          <h3 style="font-size: 18px; font-weight: 700; color: var(--text-primary);">Solar Pump Transition Guide</h3>
          <span class="status-badge badge-active">Analysis Complete</span>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px;">
          <div class="metric-card">
            <span style="font-size: 11px; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Best Option</span>
            <div style="font-size: 20px; font-weight: 700; color: var(--success); margin-top: 6px;">Install Solar Pump</div>
          </div>
          <div class="metric-card">
            <span style="font-size: 11px; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Break-Even Period</span>
            <div style="font-size: 20px; font-weight: 700; color: var(--primary); margin-top: 6px;">18 Months of Fuel Savings</div>
          </div>
          <div class="metric-card">
            <span style="font-size: 11px; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Long-term Savings</span>
            <div style="font-size: 24px; font-weight: 800; color: var(--success); margin-top: 2px;">High</div>
          </div>
        </div>

        <div>
          <h4 style="font-size: 13px; font-weight: 700; text-transform: uppercase; color: var(--text-muted); margin-bottom: 12px; letter-spacing: 0.05em;">Time Horizon Test (What to Expect Over Time)</h4>
          <div class="timeline-10">
            <div class="timeline-node">
              <div class="node-time">10 Days</div>
              <div class="node-line-container">
                <div class="node-dot"></div>
                <div class="node-line"></div>
              </div>
              <div class="node-body">
                <div class="node-title">High Startup Costs & Installation Work</div>
                <div class="node-desc">You will spend savings on panels and pumps, and spend 2 days setting it up in your fields.</div>
              </div>
            </div>
            <div class="timeline-node">
              <div class="node-time">10 Months</div>
              <div class="node-line-container">
                <div class="node-dot"></div>
                <div class="node-line"></div>
              </div>
              <div class="node-body">
                <div class="node-title">Zero Monthly Diesel Costs</div>
                <div class="node-desc">Free daily pump power. Monthly diesel expense drops to zero, paying back 55% of your setup cost.</div>
              </div>
            </div>
            <div class="timeline-node">
              <div class="node-time">10 Years</div>
              <div class="node-line-container">
                <div class="node-dot"></div>
                <div class="node-line"></div>
              </div>
              <div class="node-body">
                <div class="node-title">Major Financial Savings</div>
                <div class="node-desc">Decade of free pump operation. Savings exceed $8,500 after break-even. Soil moisture is kept steady.</div>
              </div>
            </div>
          </div>
        </div>

        <div style="padding: 16px; border-radius: var(--radius-sm); border: 1px solid rgba(194, 65, 12, 0.25); background: rgba(194, 65, 12, 0.03);">
          <div style="font-size: 13px; font-weight: 700; color: var(--danger); text-transform: uppercase; margin-bottom: 6px; display: flex; align-items: center; gap: 8px;">
            <svg viewBox="0 0 24 24" style="width:16px; height:16px; fill:currentColor;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
            Friendly Critic Alert (What to Watch Out For)
          </div>
          <p style="font-size: 13px; color: var(--text-secondary); line-height: 1.5;">Solar pumps save massive amounts of money in the long run. However, the pump depends on sunlight, meaning you cannot pump water at night. <strong>Action Tip:</strong> Install a small concrete water storage tank on higher ground. Pump water into the tank during sunny days, and let it irrigate the crops via gravity feed at night.</p>
        </div>

        <div style="display: flex; justify-content: flex-end; gap: 12px; flex-wrap: wrap;">
          <button class="btn btn-secondary" style="padding: 8px 16px; font-size: 13px;">Check Government Subsidies</button>
          <button class="btn btn-primary" style="padding: 8px 16px; font-size: 13px; gap:8px;">
            <svg viewBox="0 0 24 24" style="width:14px; height:14px; fill:currentColor;"><path d="M19 12v7H5v-7H3v7c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-7h-2zm-6 .67l2.59-2.58L17 11.5l-5 5-5-5 1.41-1.41L11 12.67V3h2v9.67z"/></svg>
            Download Simple PDF Guide
          </button>
        </div>
      </div>
    `
  },
  selling: {
    input: "Should I sell my vegetables directly to local families or sell to a wholesale distributor?",
    class: "Farming Business / Marketing",
    confidence: "82%",
    framework: "Risk Finder (Pre-Mortem)",
    logLines: [
      { text: "🥬 Analyzing distribution path: Direct Selling vs. Wholesale distributor...", class: "terminal-indigo" },
      { text: "💸 Estimating direct retail profit margins vs. bulk discount margins...", class: "terminal-indigo" },
      { text: "🚚 Assessing transportation costs and labor requirements for both...", class: "terminal-indigo" },
      { text: "👥 Factoring in time required to manage local customer sales and deliveries...", class: "terminal-indigo" },
      { text: "📉 Running risk scenarios: local customer churn vs. bulk distributor price drops...", class: "terminal-cyan" },
      { text: "🛡️ Pre-Mortem failure check: what if local market demand drops by 40% next month...", class: "terminal-warning" },
      { text: "📋 Formatting comparative risk paths...", class: "terminal-indigo" },
      { text: "✅ Analysis complete. Your Marketing Decision Guide is ready!", class: "terminal-success" }
    ],
    resultHTML: `
      <div style="display: grid; grid-template-columns: 1fr; gap: 24px;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-glass); padding-bottom: 12px; flex-wrap: wrap; gap: 10px;">
          <h3 style="font-size: 18px; font-weight: 700; color: var(--text-primary);">Vegetable Marketing Decision Guide</h3>
          <span class="status-badge badge-active" style="background:var(--warning-glow); color:var(--warning); border-color:rgba(217,119,6,0.2);">Medium Risk Index</span>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px;">
          <div class="metric-card">
            <span style="font-size: 11px; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Best Option</span>
            <div style="font-size: 20px; font-weight: 700; color: var(--success); margin-top: 6px;">Wholesale Distributor</div>
          </div>
          <div class="metric-card">
            <span style="font-size: 11px; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Profit Margin</span>
            <div style="font-size: 20px; font-weight: 700; color: var(--warning); margin-top: 6px;">Lower but Stable</div>
          </div>
          <div class="metric-card">
            <span style="font-size: 11px; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Workload level</span>
            <div style="font-size: 18px; font-weight: 700; color: var(--success); margin-top: 6px;">Low (Saves Time)</div>
          </div>
        </div>

        <div>
          <h4 style="font-size: 13px; font-weight: 700; text-transform: uppercase; color: var(--text-muted); margin-bottom: 12px; letter-spacing: 0.05em;">What Could Go Wrong? (Risk Finder Paths)</h4>
          <div class="premortem-container">
            <div class="premortem-alert">
              ⚠️ Future Scenario: Leftover Vegetables Rotting or Low Sales
            </div>
            <div class="premortem-reasons">
              <div class="premortem-card" style="border-left: 4px solid var(--danger);">
                <h4>If You Sell Direct to Families (Fail Path)</h4>
                <p>You spend 3 days a week driving to deliver boxes. Many customers skip weeks, leaving you with 300 lbs of rotting greens you cannot sell.</p>
              </div>
              <div class="premortem-card" style="border-left: 4px solid var(--warning);">
                <h4>If You Sell to Wholesale (Fail Path)</h4>
                <p>Wholesaler cuts bulk price by 25% due to national market surplus, lowering your seasonal earnings below budget.</p>
              </div>
            </div>
          </div>
        </div>

        <div style="padding: 16px; border-radius: var(--radius-sm); border: 1px solid rgba(194, 65, 12, 0.25); background: rgba(194, 65, 12, 0.03);">
          <div style="font-size: 13px; font-weight: 700; color: var(--danger); text-transform: uppercase; margin-bottom: 6px; display: flex; align-items: center; gap: 8px;">
            <svg viewBox="0 0 24 24" style="width:16px; height:16px; fill:currentColor;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
            Friendly Critic Alert (What to Watch Out For)
          </div>
          <p style="font-size: 13px; color: var(--text-secondary); line-height: 1.5;">Direct selling has high profit margins, but wastes too much farm time in delivery logistics and marketing. Wholesale saves your time so you can grow more crops, but has price risks. <strong>Action Tip:</strong> Sign a contract with a wholesale distributor for 75% of your crop, and sell the remaining 25% locally at a farm stall for higher cash margins.</p>
        </div>

        <div style="display: flex; justify-content: flex-end; gap: 12px; flex-wrap: wrap;">
          <button class="btn btn-secondary" style="padding: 8px 16px; font-size: 13px;">View Wholesale Buyer Directory</button>
          <button class="btn btn-primary" style="padding: 8px 16px; font-size: 13px; gap:8px;">
            <svg viewBox="0 0 24 24" style="width:14px; height:14px; fill:currentColor;"><path d="M19 12v7H5v-7H3v7c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-7h-2zm-6 .67l2.59-2.58L17 11.5l-5 5-5-5 1.41-1.41L11 12.67V3h2v9.67z"/></svg>
            Download Simple PDF Guide
          </button>
        </div>
      </div>
    `
  }
};

// 2. Interactive Pipeline Flow Simulator Engine
function initDemoSimulator() {
  const inputEl = document.getElementById("demo-decision-input");
  const runBtn = document.getElementById("run-demo-btn");
  const terminalEl = document.getElementById("demo-terminal");
  const resultEl = document.getElementById("demo-result");
  const presetBtns = document.querySelectorAll(".preset-btn");

  let activePreset = "agriculture";

  // Preset button actions
  presetBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      // Clear active class
      presetBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      activePreset = btn.getAttribute("data-preset");
      inputEl.value = scenarioPresets[activePreset].input;
      
      // Hide previous results
      terminalEl.style.display = "none";
      resultEl.style.display = "none";
    });
  });

  // Run pipeline trigger
  runBtn.addEventListener("click", async () => {
    let presetData = scenarioPresets[activePreset];
    if (inputEl.value.trim() !== presetData.input.trim()) {
      // Build a fallback custom preset based on the user's text
      presetData = generateCustomPreset(inputEl.value.trim());
    }

    // Reset components
    terminalEl.innerHTML = "";
    terminalEl.style.display = "block";
    resultEl.style.display = "none";
    runBtn.disabled = true;
    runBtn.style.opacity = 0.5;

    // Simulate logs typing step by step
    for (let i = 0; i < presetData.logLines.length; i++) {
      const line = presetData.logLines[i];
      const logLineDiv = document.createElement("div");
      logLineDiv.className = `terminal-line ${line.class || ""}`;
      
      // Spinner for pending tasks
      if (i < presetData.logLines.length - 1) {
        logLineDiv.innerHTML = `${line.text} <span class="spinner"></span>`;
      } else {
        logLineDiv.innerHTML = line.text;
      }
      
      terminalEl.appendChild(logLineDiv);
      terminalEl.scrollTop = terminalEl.scrollHeight;

      // Simulate network delay
      const delay = Math.floor(Math.random() * 400) + 300; 
      await new Promise(resolve => setTimeout(resolve, delay));
      
      // Remove spinner from completed line
      const spinner = logLineDiv.querySelector(".spinner");
      if (spinner) spinner.remove();
    }

    // Render results panel
    resultEl.innerHTML = presetData.resultHTML;
    resultEl.style.display = "block";
    
    // Enable run button
    runBtn.disabled = false;
    runBtn.style.opacity = 1;

    // Scroll to results smoothly
    resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

// Fallback generator for custom decisions (simple, readable)
function generateCustomPreset(userInput) {
  return {
    class: "General Advice Guide",
    logLines: [
      { text: "⚡ Reading your custom choice details...", class: "terminal-indigo" },
      { text: "🔍 Searching for typical risks and opportunities related to this choice...", class: "terminal-indigo" },
      { text: "📈 Checking online references, rates and basic guidelines...", class: "terminal-cyan" },
      { text: "⚖️ Weighing the pros and cons based on safety and ease...", class: "terminal-indigo" },
      { text: "🛡️ Friendly Critic: identifying potential pitfalls and risks...", class: "terminal-warning" },
      { text: "📋 Compiling your easy-to-read Decision Guide...", class: "terminal-indigo" },
      { text: "✅ Analysis complete. Your Custom Decision Guide is ready below!", class: "terminal-success" }
    ],
    resultHTML: `
      <div style="display: grid; grid-template-columns: 1fr; gap: 24px;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-glass); padding-bottom: 12px; flex-wrap: wrap; gap: 10px;">
          <h3 style="font-size: 18px; font-weight: 700; color: var(--text-primary);">Custom Decision Guide</h3>
          <span class="status-badge badge-active">Analysis Complete</span>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px;">
          <div class="metric-card">
            <span style="font-size: 11px; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Best Option</span>
            <div style="font-size: 20px; font-weight: 700; color: var(--success); margin-top: 6px;">Option A (Proceed)</div>
          </div>
          <div class="metric-card">
            <span style="font-size: 11px; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Match Rating</span>
            <div style="font-size: 24px; font-weight: 800; color: var(--primary); margin-top: 2px;">80%</div>
          </div>
          <div class="metric-card">
            <span style="font-size: 11px; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Risk Rating</span>
            <div style="font-size: 18px; font-weight: 700; color: var(--warning); margin-top: 6px;">Medium Risk</div>
          </div>
        </div>

        <div>
          <h4 style="font-size: 13px; font-weight: 700; text-transform: uppercase; color: var(--text-muted); margin-bottom: 12px; letter-spacing: 0.05em;">Choice Comparison (Out of 5 Stars)</h4>
          <table class="matrix-table">
            <thead>
              <tr>
                <th>Extracted Option</th>
                <th>Benefit Match</th>
                <th>Safety / Ease</th>
                <th>Value for Money</th>
                <th style="color: var(--primary);">Overall Rating</th>
              </tr>
            </thead>
            <tbody>
              <tr style="background: rgba(46, 125, 50, 0.04);">
                <td style="font-weight: 600; color: var(--success);">Option A: Proceed with change</td>
                <td>⭐⭐⭐⭐ (High Benefit)</td>
                <td>⭐⭐⭐ (Requires some adaptation)</td>
                <td>⭐⭐⭐⭐ (Good long-term value)</td>
                <td style="font-weight: 700; color: var(--success);">⭐⭐⭐⭐ (Recommended Choice)</td>
              </tr>
              <tr>
                <td style="font-weight: 600;">Option B: Retain Status Quo (Keep as is)</td>
                <td>⭐⭐ (Low Benefit)</td>
                <td>⭐⭐⭐⭐⭐ (No effort/Comfortable)</td>
                <td>⭐⭐ (Missed opportunity)</td>
                <td style="font-weight: 700; color: var(--text-secondary);">⭐⭐⭐ (Stable Choice)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style="padding: 16px; border-radius: var(--radius-sm); border: 1px solid rgba(194, 65, 12, 0.25); background: rgba(194, 65, 12, 0.03);">
          <div style="font-size: 13px; font-weight: 700; color: var(--danger); text-transform: uppercase; margin-bottom: 6px; display: flex; align-items: center; gap: 8px;">
            <svg viewBox="0 0 24 24" style="width:16px; height:16px; fill:currentColor;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
            Friendly Critic Alert (What to Watch Out For)
          </div>
          <p style="font-size: 13px; color: var(--text-secondary); line-height: 1.5;">Proceeding with Option A is recommended for growth, but requires some short-term adjustments. <strong>Action Tip:</strong> Make sure you write down your main targets and check if you have enough savings to cover the initial setup costs before committing fully.</p>
        </div>

        <div style="display: flex; justify-content: flex-end; gap: 12px; flex-wrap: wrap;">
          <button class="btn btn-secondary" style="padding: 8px 16px; font-size: 13px;">View Historical Records</button>
          <button class="btn btn-primary" style="padding: 8px 16px; font-size: 13px; gap:8px;">
            <svg viewBox="0 0 24 24" style="width:14px; height:14px; fill:currentColor;"><path d="M19 12v7H5v-7H3v7c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-7h-2zm-6 .67l2.59-2.58L17 11.5l-5 5-5-5 1.41-1.41L11 12.67V3h2v9.67z"/></svg>
            Download Simple PDF Guide
          </button>
        </div>
      </div>
    `
  };
}

// 3. Auth Panel Showcase Carousel Slider
function initAuthSlider() {
  const slides = document.querySelectorAll(".auth-slide");
  const dots = document.querySelectorAll(".indicator-dot");
  if (!slides.length) return;

  let currentIndex = 0;
  let slideInterval;

  function showSlide(index) {
    slides.forEach(s => s.classList.remove("active"));
    dots.forEach(d => d.classList.remove("active"));

    slides[index].classList.add("active");
    dots[index].classList.add("active");
    currentIndex = index;
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener("click", () => {
      showSlide(idx);
      resetInterval();
    });
  });

  function startInterval() {
    slideInterval = setInterval(() => {
      let nextIndex = (currentIndex + 1) % slides.length;
      showSlide(nextIndex);
    }, 5000);
  }

  function resetInterval() {
    clearInterval(slideInterval);
    startInterval();
  }

  startInterval();
}

// 4. Onboarding Password Strength Meter (Simplified labels)
function initPasswordStrengthMeter() {
  const passwordInput = document.getElementById("password");
  const strengthContainer = document.getElementById("strength-container");
  const strengthBar = document.getElementById("strength-bar");
  const strengthLabel = document.getElementById("strength-label");

  if (!passwordInput || !strengthContainer) return;

  passwordInput.addEventListener("input", () => {
    const val = passwordInput.value;
    if (!val) {
      strengthContainer.style.display = "none";
      return;
    }

    strengthContainer.style.display = "block";
    let score = 0;

    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;

    // Reset classes
    strengthBar.className = "strength-bar-grid";

    if (val.length < 6) {
      strengthBar.classList.add("strength-weak");
      strengthLabel.innerHTML = "<span style='color:var(--danger)'>Too Short</span>";
    } else if (score <= 1) {
      strengthBar.classList.add("strength-weak");
      strengthLabel.innerHTML = "<span style='color:var(--danger)'>Weak Password</span>";
    } else if (score === 2) {
      strengthBar.classList.add("strength-fair");
      strengthLabel.innerHTML = "<span style='color:var(--warning)'>Fair Password</span>";
    } else if (score === 3) {
      strengthBar.classList.add("strength-good");
      strengthLabel.innerHTML = "<span style='color:var(--info)'>Good Password</span>";
    } else if (score >= 4) {
      strengthBar.classList.add("strength-strong");
      strengthLabel.innerHTML = "<span style='color:var(--success)'>Strong Password</span>";
    }
  });
}

// 5. Auth Forms Clientside Validation & Simulated OAuth Handshake
function initFormValidation() {
  const loginForm = document.getElementById("login-form");
  const signupForm = document.getElementById("signup-form");
  const passwordToggle = document.getElementById("password-toggle");
  const passwordInput = document.getElementById("password");
  const overlay = document.getElementById("loading-overlay");
  const overlayText = document.getElementById("loading-text");
  const overlaySub = document.getElementById("loading-sub");

  // Show/Hide Password Toggle
  if (passwordToggle && passwordInput) {
    passwordToggle.addEventListener("click", () => {
      const isPassword = passwordInput.getAttribute("type") === "password";
      passwordInput.setAttribute("type", isPassword ? "text" : "password");
      
      const eyeIcon = document.getElementById("eye-icon");
      if (eyeIcon) {
        if (isPassword) {
          // Open eye SVG path
          eyeIcon.innerHTML = `<path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zm0 8c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm0-13C7 2 2.73 5.11 1 9.5 2.73 13.89 7 17 12 17s9.27-3.11 11-7.5C21.27 5.11 17 2 12 2zm0 13c-3.03 0-5.5-2.47-5.5-5.5S8.97 4 12 4s5.5 2.47 5.5 5.5S15.03 15 12 15z"/>`;
        } else {
          // Closed eye path
          eyeIcon.innerHTML = `<path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>`;
        }
      }
    });
  }

  // Clear errors helper
  function clearErrors() {
    document.querySelectorAll(".form-group").forEach(g => {
      g.classList.remove("error");
      const errEl = g.querySelector(".validation-error-msg");
      if (errEl) errEl.style.display = "none";
    });
  }

  // Set field error helper
  function setError(groupId, errorId, message) {
    const group = document.getElementById(groupId);
    const errorEl = document.getElementById(errorId);
    if (group && errorEl) {
      group.classList.add("error");
      errorEl.textContent = message;
      errorEl.style.display = "flex";
    }
  }

  // Email format checker
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Login handler
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearErrors();

      const emailVal = document.getElementById("email").value.trim();
      const passVal = document.getElementById("password").value;
      let hasError = false;

      if (!emailVal) {
        setError("group-email", "error-email", "Email Address is required.");
        hasError = true;
      } else if (!isValidEmail(emailVal)) {
        setError("group-email", "error-email", "Please enter a valid email address.");
        hasError = true;
      }

      if (!passVal) {
        setError("group-password", "error-password", "Password is required.");
        hasError = true;
      }

      if (hasError) return;

      // Start simulated loading transition
      overlay.style.display = "flex";
      overlayText.textContent = "Logging you in securely...";
      overlaySub.textContent = "Connecting to Decision Co-Pilot server";

      await new Promise(r => setTimeout(r, 1000));
      overlayText.textContent = "Checking your saved profile...";
      overlaySub.textContent = "Loading decisions and notes";

      await new Promise(r => setTimeout(r, 1200));
      overlayText.textContent = "Session Verified! Loading Dashboard...";
      overlaySub.textContent = "Redirecting you now...";

      await new Promise(r => setTimeout(r, 800));
      window.location.href = "dashboard.html"; // Redirect to standalone dashboard page
    });
  }

  // Signup handler
  if (signupForm) {
    signupForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearErrors();

      const nameVal = document.getElementById("name").value.trim();
      const emailVal = document.getElementById("email").value.trim();
      const passVal = document.getElementById("password").value;
      const termsAgree = document.getElementById("terms-agree").checked;
      let hasError = false;

      if (!nameVal) {
        setError("group-name", "error-name", "Full Name is required.");
        hasError = true;
      }

      if (!emailVal) {
        setError("group-email", "error-email", "Email Address is required.");
        hasError = true;
      } else if (!isValidEmail(emailVal)) {
        setError("group-email", "error-email", "Please enter a valid email address.");
        hasError = true;
      }

      if (!passVal) {
        setError("group-password", "error-password", "Password is required.");
        hasError = true;
      } else if (passVal.length < 8) {
        setError("group-password", "error-password", "Password must be at least 8 characters.");
        hasError = true;
      }

      if (!termsAgree) {
        setError("group-terms", "error-terms", "You must agree to the terms.");
        hasError = true;
      }

      if (hasError) return;

      // Start simulated loading onboarding redirect
      overlay.style.display = "flex";
      overlayText.textContent = "Creating your account...";
      overlaySub.textContent = "Setting up your personal decision vault";

      await new Promise(r => setTimeout(r, 1000));
      overlayText.textContent = "Verifying email details...";
      overlaySub.textContent = "Establishing security keys";

      await new Promise(r => setTimeout(r, 1200));
      overlayText.textContent = "Account Created! Setting up Dashboard...";
      overlaySub.textContent = "Redirecting you now...";

      await new Promise(r => setTimeout(r, 800));
      window.location.href = "dashboard.html"; // Redirect to standalone dashboard page
    });
  }
}
