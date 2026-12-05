/* ============================================================
   Kamran Khan Portfolio — Interactive Behaviors
   ============================================================ */

const CASE_STUDIES = {
  meridian: {
    meta: "FINTECH · WEB & iOS · 2026",
    title: "Meridian Wealth — Calm Portfolio Architecture",
    kpis: [
      { value: "+38%", label: "Rebalance task completion" },
      { value: "-44%", label: "Onboarding drop-off" },
      { value: "4.8 / 5", label: "Post-launch CSAT" }
    ],
    challenge:
      "Private wealth clients felt overwhelmed by legacy brokerage tables packed with redundant ticker columns and ambiguous tax warnings, causing 44% abandonment during guided portfolio rebalancing.",
    insights:
      "Moderated usability testing with 18 active investors revealed that users wanted scenario confidence ('What changes in my risk & tax exposure?') before inspecting line-item trades.",
    decisions: [
      "Introduced a progressive 'Preview Impact' drawer summarizing tax delta and risk shift in plain language prior to order confirmation.",
      "Replaced dense 12-column tables with scannable allocation cards pairing tabular numerals with clean sparkline trajectories.",
      "Unified desktop web and iOS workflows under a shared semantic token palette optimized for daytime clarity."
    ]
  },
  vespera: {
    meta: "HEALTHTECH · CLINICAL TRIAGE · 2025",
    title: "Vespera — Bedside Triage Companion",
    kpis: [
      { value: "2.1×", label: "Faster intake handoff" },
      { value: "98%", label: "Nurse SUS usability" },
      { value: "-61%", label: "Alert fatigue incidents" }
    ],
    challenge:
      "Emergency department nurses were toggling across three disconnected monitors while logging bedside vitals, resulting in missed subtle trend shifts and alarm fatigue.",
    insights:
      "Shadowing 12 night-shift nurses showed that binary red/green thresholds caused unnecessary interruptions; clinicians needed quiet trajectory context and one-thumb smartwatch acknowledgements.",
    decisions: [
      "Designed a tiered escalation model distinguishing informational drifts from actionable thresholds using calm sage, amber, and terracotta cues.",
      "Created a glove-friendly Apple Watch companion for instant haptic vitals verification without leaving the patient's bedside.",
      "Built high-contrast typography readable under dim night-shift lighting."
    ]
  },
  kinetik: {
    meta: "CREATIVE TOOLING · DESKTOP DAW · 2025",
    title: "Kinetik — Spatial Audio Mixing Workspace",
    kpis: [
      { value: "+52%", label: "Daily session depth" },
      { value: "-33%", label: "Routing setup time" },
      { value: "60 fps", label: "Zero-jank canvas" }
    ],
    challenge:
      "Sound designers working in Dolby Atmos struggled with nested modal windows and eye-straining neon timelines during 8–10 hour mastering sessions.",
    insights:
      "Contextual inquiry with 14 audio engineers highlighted that spatial panning belongs directly on the primary stage rather than hidden inside inspector sub-tabs.",
    decisions: [
      "Crafted a calibrated charcoal surface hierarchy with warm amber active states that preserve visual focus without retinal glare.",
      "Unified 3D object panning, gain staging, and automation curves into a single keyboard-navigable stage.",
      "Defined micro-animation curves under 140ms so fader feedback feels tactile and immediate."
    ]
  },
  looma: {
    meta: "DESIGN SYSTEMS · MULTI-BRAND · 2024",
    title: "Looma — Unified Token & Component Engine",
    kpis: [
      { value: "3.4×", label: "Faster UI feature delivery" },
      { value: "420", label: "Semantic design tokens" },
      { value: "100%", label: "WCAG AA contrast verified" }
    ],
    challenge:
      "Four acquired SaaS products maintained diverging button styles, spacing rules, and ad-hoc dark modes, slowing frontend delivery and fragmenting brand trust.",
    insights:
      "Auditing 90+ production screens revealed 19 variants of the same modal and zero shared naming convention between Figma and React.",
    decisions: [
      "Architected a 3-tier token taxonomy (primitive → semantic → component) synced automatically from Figma Variables to CSS/JSON.",
      "Shipped 38 accessible React + Storybook primitives with built-in keyboard navigation and density presets.",
      "Co-authored adoption playbooks with staff engineers, reaching 94% component coverage in one quarter."
    ]
  }
};

const PROCESS_STAGES = [
  {
    code: "STAGE 01 · DISCOVERY",
    title: "Align on the sharpest problem before drawing a single frame.",
    copy: "I audit existing analytics, shadow real user workflows, and run concise stakeholder interviews to map friction points and define concrete success metrics.",
    activities: [
      "Heuristic & accessibility UX audit",
      "User interviews & session synthesis",
      "North-star metric & scope alignment"
    ],
    deliverables: [
      "UX Friction & Opportunity Matrix",
      "Jobs-to-be-Done Flow Map",
      "Prioritized Product Roadmap"
    ]
  },
  {
    code: "STAGE 02 · ARCHITECTURE",
    title: "Structure information so complex paths feel effortless.",
    copy: "Before visual polish, I pressure-test navigation, edge cases, empty states, and multi-role permissions through rapid low-fidelity wireflows.",
    activities: [
      "Information architecture & taxonomy",
      "End-to-end happy & edge-case flows",
      "Rapid clickable concept validation"
    ],
    deliverables: [
      "Interactive Wireflow Prototype",
      "State & Error Edge-Case Spec",
      "Validated Usability Notes"
    ]
  },
  {
    code: "STAGE 03 · CRAFT & MOTION",
    title: "Shape typography, spacing, and motion with restraint.",
    copy: "Every surface, typographic scale, and micro-interaction is tuned for visual calm, scannability, and unmistakable product character.",
    activities: [
      "Visual direction & typographic pairing",
      "Responsive & dark/light mode refinement",
      "Micro-interaction & timing prototypes"
    ],
    deliverables: [
      "Production-Ready Figma Screens",
      "Interactive Prototype Flows",
      "Motion & Transition Specs"
    ]
  },
  {
    code: "STAGE 04 · SYSTEMS & HANDOFF",
    title: "Ship cleanly with zero translation loss to code.",
    copy: "I partner side-by-side with frontend engineers using semantic Figma variables, token exports, and thorough visual QA until launch.",
    activities: [
      "Semantic Figma variable structuring",
      "Developer walkthroughs & spec annotations",
      "Live staging UI & accessibility QA"
    ],
    deliverables: [
      "Documented Component Library",
      "JSON / CSS Token Mapping",
      "Post-Launch Polish Checklist"
    ]
  }
];

document.addEventListener("DOMContentLoaded", () => {
  initScrollProgress();
  initRevealObserver();
  initHeroGridToggle();
  initMobileNav();
  initCaseFilter();
  initTokenSandbox();
  initProcessTabs();
  initCaseModal();
  initContactSection();
});

function initHeroGridToggle() {
  const studio = document.getElementById("heroStudio");
  const btn = document.getElementById("toggleGridBtn");
  if (!studio || !btn) return;

  btn.addEventListener("click", () => {
    const isOn = studio.getAttribute("data-grid") === "on";
    const next = !isOn;
    studio.setAttribute("data-grid", next ? "on" : "off");
    btn.setAttribute("aria-pressed", String(next));
    btn.querySelector("span:last-child").textContent = next ? "Hide grid" : "Show grid";
  });
}

function initScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return;

  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    bar.style.width = `${pct}%`;
  };

  window.addEventListener("scroll", update, { passive: true });
  update();
}

function initRevealObserver() {
  const nodes = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    nodes.forEach((n) => n.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px -10px 0px" }
  );

  nodes.forEach((node) => observer.observe(node));
}

function initMobileNav() {
  const toggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileNav");
  if (!toggle || !drawer) return;

  const closeMenu = () => {
    drawer.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const isOpen = !drawer.hidden;
    drawer.hidden = isOpen;
    toggle.setAttribute("aria-expanded", String(!isOpen));
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

function initCaseFilter() {
  const buttons = document.querySelectorAll(".filter-chip");
  const cards = document.querySelectorAll(".case-card");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      cards.forEach((card) => {
        const cats = (card.dataset.category || "").split(" ");
        const show = filter === "all" || cats.includes(filter);
        card.classList.toggle("is-hidden", !show);
      });
    });
  });
}

function initTokenSandbox() {
  const sandbox = document.getElementById("tokenSandbox");
  if (!sandbox) return;

  const buttons = sandbox.querySelectorAll(".sandbox-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const theme = btn.dataset.sandboxTheme;
      sandbox.setAttribute("data-theme", theme);
      buttons.forEach((b) => b.classList.toggle("is-active", b === btn));
    });
  });
}

function initProcessTabs() {
  const tabs = document.querySelectorAll(".process-tab");
  const codeEl = document.getElementById("processStageCode");
  const titleEl = document.getElementById("processStageTitle");
  const copyEl = document.getElementById("processStageCopy");
  const actEl = document.getElementById("processActivities");
  const delEl = document.getElementById("processDeliverables");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const idx = Number(tab.dataset.step);
      const stage = PROCESS_STAGES[idx];
      if (!stage) return;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      codeEl.textContent = stage.code;
      titleEl.textContent = stage.title;
      copyEl.textContent = stage.copy;
      actEl.innerHTML = stage.activities.map((item) => `<li>${item}</li>`).join("");
      delEl.innerHTML = stage.deliverables.map((item) => `<li>${item}</li>`).join("");
    });
  });
}

function initCaseModal() {
  const modal = document.getElementById("caseModal");
  const closeBtn = document.getElementById("modalClose");
  const metaEl = document.getElementById("modalMeta");
  const titleEl = document.getElementById("modalTitle");
  const bodyEl = document.getElementById("modalBody");
  if (!modal) return;

  let lastFocused = null;

  const openCase = (key) => {
    const data = CASE_STUDIES[key];
    if (!data) return;
    lastFocused = document.activeElement;

    metaEl.textContent = data.meta;
    titleEl.textContent = data.title;
    bodyEl.innerHTML = `
      <div class="modal-kpis">
        ${data.kpis
          .map(
            (k) => `
          <div class="modal-kpi">
            <strong>${k.value}</strong>
            <span class="mono-label">${k.label}</span>
          </div>`
          )
          .join("")}
      </div>
      <div class="modal-section">
        <h4>The Challenge</h4>
        <p>${data.challenge}</p>
      </div>
      <div class="modal-section">
        <h4>Research Insight</h4>
        <p>${data.insights}</p>
      </div>
      <div class="modal-section">
        <h4>Key Design Decisions</h4>
        <ul class="modal-list">
          ${data.decisions.map((d) => `<li>${d}</li>`).join("")}
        </ul>
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  };

  document.querySelectorAll("[data-open-case]").forEach((btn) => {
    btn.addEventListener("click", () => openCase(btn.dataset.openCase));
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
}

function initContactSection() {
  const copyBtn = document.getElementById("copyEmailBtn");
  const toast = document.getElementById("toast");
  const scopeChips = document.querySelectorAll(".scope-chip");
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  };

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = "hello@kamrankhan.design";
      const label = copyBtn.querySelector("span");
      try {
        await navigator.clipboard.writeText(email);
        showToast("Email copied to clipboard");
      } catch {
        showToast(email);
      }
      if (label) {
        label.textContent = "Copied";
        clearTimeout(copyBtn._timer);
        copyBtn._timer = setTimeout(() => {
          label.textContent = "Copy";
        }, 1800);
      }
    });
  }

  scopeChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chip.classList.toggle("is-selected");
    });
  });

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const brief = document.getElementById("projectBrief").value.trim();

      if (!name || !email || !brief || !email.includes("@")) {
        feedback.textContent = "Please fill in your name, a valid email, and a short brief.";
        feedback.classList.add("is-error");
        return;
      }

      const selectedScopes = Array.from(document.querySelectorAll(".scope-chip.is-selected"))
        .map((c) => c.dataset.scope)
        .join(", ");

      feedback.classList.remove("is-error");
      feedback.textContent = `Thanks, ${name}! Brief received${selectedScopes ? ` (${selectedScopes})` : ""}. I’ll reply within 24h.`;
      form.reset();
      showToast("Inquiry sent — talk soon!");
    });
  }
}
