(() => {
  "use strict";

  const CAPITAL_MAP = [
    {
      share: "FLAGSHIP VC FUND",
      title: "March EXP I",
      check: "$50M · $1.5M Avg.",
      note:
        "TMG's 2nd institutional fund backing Series Seed to Series B platforms in Consumer Health (50% pro-rata reserves)."
    },
    {
      share: "PRE-SEED ACCELERATOR",
      title: "AVA I Fund",
      check: "$10M · $250K Check",
      note:
        "Managed by The March Group alongside UC Davis's Aggie Venture Accelerator ($175K cash + $75K in-kind, ~10% stake)."
    },
    {
      share: "UC DAVIS ONE HEALTH",
      title: "Academic IP",
      check: "330+ Startups · $4.2B+",
      note:
        "Anchored in UC Davis's >$1B annual research engine (#1 in Food Science, Nutrition, Agriculture & Veterinary Science)."
    },
    {
      share: "PARADIGM SHIFT",
      title: "GLP-1 & AI",
      check: "$79B GLP-1 · $14.5T Food",
      note:
        "GLP-1 adoption and 10–100x AI biotech speed-up are creating a new healthspan-driven consumer health economy."
    }
  ];

  const PORTFOLIO = [
    {
      id: "amplifye",
      name: "Amplifye (P24)",
      monogram: "A",
      sector: "exp",
      sectorLabel: "March EXP I · AVA Grad",
      stage: "Precision Nutrition · $50M Series A Peers",
      spotlight: true,
      tagline:
        "Precision protease platform doubling bioavailable protein in a $45B global supplement market.",
      details:
        "Spin-out from Dr. Justin Siegel's Lab at UC Davis under Nobel Laureate David Baker (2024). Amplifye's acid-activated proteases—led by P24—serve as a drop-in solution enhancing protein digestibility across consumer health, animal health, and industrials.",
      coInvestors: "UC Davis IIFH Spinout · 8.5% Market CAGR (2024–2030)",
      hq: "Davis, CA",
      founderNote:
        "Building an entirely new category of Precision Protein—fundamentally changing our relationship with protein."
    },
    {
      id: "rivalz",
      name: "Rivalz",
      monogram: "R",
      sector: "exp",
      sectorLabel: "March EXP I (Series A Lead)",
      stage: "Food & Medicine · AI Extrusion",
      spotlight: true,
      tagline:
        "AI-driven extrusion platform cracking the taste-nutrition tradeoff with 6-month time to market.",
      details:
        "Originated from a philanthropic collaboration of Mars and Tata Trusts. Rivalz pairs computational fluid dynamics, extruder digital twins, and multi-physics ML (10K+ formulations tested, 75% R&D cost reduction, 50% gross margin at scale) alongside gut microbiome pioneer Dr. Jeffrey Gordon.",
      coInvestors: "Series A Led by The March Group · AVA Graduate",
      hq: "United States",
      founderNote:
        "Designed to deploy on existing industry-standard extruders—delivering high-protein, high-fiber snacks at cost parity."
    },
    {
      id: "pharm-to-food",
      name: "Pharm to Food",
      monogram: "PF",
      sector: "ava-cohort",
      sectorLabel: "2026 AVA Cohort",
      stage: "Intelligent Health · Pre-Seed",
      tagline:
        "Molecular intelligence platform revealing complex food & biological structures via multi-omics.",
      details:
        "Spin-out from Dr. Carlito Lebrilla's Lab at UC Davis. Combines mass-spectrometry glycomics and glycoproteomics with 1,500+ food/raw material profiles (1.5M+ datapoints) and 20+ multi-omics projects at 70% gross margin.",
      coInvestors: "Aggie Venture Accelerator I · 2026 Cohort",
      hq: "Davis, CA",
      founderNote:
        "Dual-engine CRO and AI-structured molecular dataset powering predictive formulation for food, biotech, and health."
    },
    {
      id: "sinewus",
      name: "SinewUS",
      monogram: "S",
      sector: "ava-cohort",
      sectorLabel: "2026 AVA Cohort",
      stage: "Connected Rehab · Pre-Seed",
      tagline:
        "Lab-grade connected tendon training platform bringing Baar Lab protocols to everyday athletes.",
      details:
        "UC Davis spin-out led by tendon authority Dr. Keith Baar (advisor on Kevin Durant and Jayson Tatum's Achilles recoveries) and Dr. Alec Avey (CEO). Pairs a Bluetooth Core load cell ($149) with a recurring subscription ($9.99/mo) in a $70B US sport & rehab TAM.",
      coInvestors: "Aggie Venture Accelerator I · Exclusive UC Davis License (Mar 2026)",
      hq: "Davis, CA",
      founderNote:
        "Productizing elite, lab-proven isometric tendon science into a scalable consumer hardware-software platform."
    },
    {
      id: "thrivespan",
      name: "ThriveSpan",
      monogram: "TS",
      sector: "ava-cohort",
      sectorLabel: "2026 AVA Cohort",
      stage: "Precision Metabolic Wellness",
      tagline:
        "Mayo-validated diagnostics and UC Davis multi-omics guidance tailored for GLP-1 users.",
      details:
        "UC Davis–Mayo Clinic Labs spin-out with founders from UC Davis, Mars, and Hims & Hers. Pairs the exclusive Mayo-validated GLP-1 Metabolic Health Panel with longitudinal tracking to flag muscle loss early and curb side effects.",
      coInvestors: "Aggie Venture Accelerator I · Mayo Clinic Labs Partnership",
      hq: "California",
      founderNote:
        "Targeting 30M+ projected US GLP-1 users by 2030 across a $500B+ precision metabolic wellness category."
    },
    {
      id: "infinant-health",
      name: "Infinant Health",
      monogram: "IH",
      sector: "ava-grad",
      sectorLabel: "AVA Graduate",
      stage: "Series D ($275M Valuation)",
      tagline:
        "Microbiome-directed precision nutrition supporting infant gut health and immune development.",
      details:
        "UC Davis translational microbiome graduate advancing clinically validated infant nutrition and probiotic interventions, scaling through Series D.",
      coInvestors: "UC Davis Ecosystem · AVA Graduate ($292M Cohort Total)",
      hq: "Davis, CA",
      founderNote:
        "Flagship example of UC Davis nutrition research scaling into commercial clinical impact."
    },
    {
      id: "one-bio",
      name: "One.bio",
      monogram: "OB",
      sector: "ava-grad",
      sectorLabel: "AVA Graduate",
      stage: "Series A ($45M Valuation)",
      tagline:
        "AI-mapped bioactive dietary fibers engineered to restore gut microbiome diversity.",
      details:
        "Translates UC Davis analytical glycomics into targeted prebiotic and fiber ingredients for functional foods and consumer metabolic health.",
      coInvestors: "UC Davis Ecosystem · AVA Graduate",
      hq: "Sacramento, CA",
      founderNote:
        "Bridging precision carbohydrate chemistry with clean-label food manufacturing."
    },
    {
      id: "oobli",
      name: "Oobli",
      monogram: "Oo",
      sector: "ava-grad",
      sectorLabel: "AVA Graduate",
      stage: "Precision Fermentation",
      tagline:
        "Sweet protein platform replacing cane sugar and artificial sweeteners without metabolic spikes.",
      details:
        "UC Davis spinout scaling plant-identical sweet proteins via precision fermentation to transform beverages and better-for-you foods.",
      coInvestors: "UC Davis Ecosystem · AVA Graduate",
      hq: "Davis, CA",
      founderNote:
        "Eliminating added sugar with gut-friendly protein sweetness."
    },
    {
      id: "engage3",
      name: "Engage3",
      monogram: "E3",
      sector: "exp",
      sectorLabel: "TMG Portfolio",
      stage: "Retail & Data Intelligence",
      tagline:
        "AI-powered price intelligence and omnichannel product attribute analytics for food & retail.",
      details:
        "Featured in The March Group's portfolio (marchgp.com), helping retailers and consumer brands optimize assortment, pricing, and nutritional transparency.",
      coInvestors: "The March Group",
      hq: "Davis, CA",
      founderNote:
        "Data infrastructure connecting consumer product attributes with retail economics."
    },
    {
      id: "celsius",
      name: "Celsius (Prior Track Record)",
      monogram: "C",
      sector: "track-record",
      sectorLabel: "Prior Track Record",
      stage: "2015 ($46M) → 2021 (>$8.1B)",
      tagline:
        "74.3x MOIC full-cycle investment case study led by Christopher Lai & Tony Lau at Horizons Ventures.",
      details:
        "Note: Track record relates to individual principals at a prior firm (Horizons Ventures), not TMG Funds. Entered in 2015 at $46M valuation; Co-Chaired board (2015–2021), led CEO transition (John Fieldly), built syndicate (GIC, Boyu, ICONIQ), created China JV, and supported $550M PepsiCo strategic investment.",
      coInvestors: "Horizons Ventures · GIC · ICONIQ · Boyu Capital · PepsiCo",
      hq: "Boca Raton, FL",
      founderNote:
        "Demonstrates hands-on board governance, strategic syndication, and global distribution scaling."
    }
  ];

  const PERSPECTIVES = [
    {
      text:
        "Amplifye's enzyme technology can double the amount of bioavailable protein in the world—unlocking new health benefits for consumers, new protein sources for animal feed, and fundamentally changing our relationship with protein.",
      name: "Amplifye (P24) Investment Thesis",
      role: "UC Davis Dr. Justin Siegel Lab Spinout · Precision Protein ($45B Market)",
      initials: "P24",
      tag: "Portfolio Thesis"
    },
    {
      text:
        "Beginning with a 1994 UC Davis Nutrition collaboration, TMG Founding Partner Harold Schmitz catalyzed Mars's global university ecosystem—creating the modern dark chocolate category via cocoa flavanols, engaging DARPA, and co-founding UC Davis IIFH.",
      name: "Mars × UC Platform Origins (1994–2015+)",
      role: "Harold Schmitz, Ph.D. · Founding Partner, The March Group",
      initials: "HS",
      tag: "Platform Lineage"
    },
    {
      text:
        "Tom Andriola built one of the largest multi-modal health data platforms in the US spanning 16M+ UC patients across EHRs, medical images, genomics, and wearables—catalyzing the UCI Institute for Precision Health after adding $125M+ revenue at Philips Healthcare.",
      name: "16M+ Patient Health Data Architecture",
      role: "Tom Andriola · Partner, The March Group (Ex-UC CIO & Philips)",
      initials: "TA",
      tag: "Operator Track Record"
    },
    {
      text:
        "During Co-Chairmanship at Celsius (2015–2021), Christopher Lai and Tony Lau (at Horizons Ventures) led entry rounds at $46M and $170M valuations, recruited CEO John Fieldly, and supported strategic expansion through a >$8.1B valuation (74.3x MOIC upon departure).",
      name: "Full-Cycle Case Study: CELSIUS",
      role: "Prior Firm Track Record (Horizons Ventures, 2015–2021; NDA disclosures apply)",
      initials: "CL",
      tag: "Prior Track Record"
    }
  ];

  const UPDATES = [
    {
      id: "ava-inno-awards-2026",
      type: "newsletter",
      badge: "2026 InnoAwards",
      badgeClass: "pill-amber",
      date: "2026",
      readTime: "Announcement",
      author: "Sacramento Business Journal",
      title: "Aggie Venture Accelerator Named a 2026 Inno Awards Honoree",
      summary:
        "The UC Davis–TMG partnership and Aggie Venture Accelerator were recognized by the Sacramento Business Journal for driving regional life-science commercialization.",
      body: [
        "The Aggie Venture Accelerator—operated in partnership with UC Davis and backed by the TMG-managed Aggie Venture Accelerator Fund—has been named a 2026 Inno Awards Honoree by the Sacramento Business Journal.",
        "Through a 120-day structured program and $250K in pre-seed capital ($175K cash + $75K in-kind), AVA accelerates translational ventures across human, animal, and planetary health from lab bench to Series Seed.",
        "Select graduates across the UC Davis innovation pipeline have collectively raised $292M from institutional co-investors including UC Investments, Better Ventures, Astanor, Leaps by Bayer, and ACRE."
      ]
    },
    {
      id: "uc-innovation-ranking-2026",
      type: "essay",
      badge: "Global Ranking",
      badgeClass: "pill-navy-outline",
      date: "2026",
      readTime: "Ecosystem Note",
      author: "UC System & QS Rankings",
      title: "UC Ranked #1 for Innovation; UC Davis #13 US Public in Research",
      summary:
        "The University of California ranks #1 nationally for utility patents and global innovation, with UC Davis ranked #1 in Food Science, Nutrition & Agriculture.",
      body: [
        "Across 10 campuses, 3 national labs, and 6 health centers, the University of California commands $8B in annual research funding (FY24–25) and generates 5 inventions per day.",
        "In the 2026 Best Colleges for Research rankings, UC Davis stands #13 among US public universities (#23 overall) and #66 globally for undergraduate alumni entrepreneurs—while holding the #1 national rank in Food Science & Nutrition, Agriculture, and Veterinary Science.",
        "Over the past 10 years, UC Davis's One Health ecosystem has produced 330+ startups raising more than $4.2B."
      ]
    },
    {
      id: "glp1-consumer-health-thesis",
      type: "essay",
      badge: "Thesis Note",
      badgeClass: "pill-subtle",
      date: "2026",
      readTime: "4 min read",
      author: "The March Group",
      title: "The New Reality in a GLP-1 World & Precision Consumer Health",
      summary:
        "With $79B in 2025 global GLP-1 sales ($16B more than generative AI) and >20% supplement growth, consumer spend is shifting toward healthspan outcomes.",
      body: [
        "Roughly 15% of US adults (~40 million people) have tried a GLP-1 therapy, contributing to the first decline in US obesity rates in years and reshaping household food spending.",
        "GLP-1 diet shifts show sharp increases in protein (+65%), fruits & vegetables (+80%), and specialty health foods (+50–60%), alongside a 40–60% drop in traditional vice snacks.",
        "At the same time, AI and diffusion models have compressed protein and bioactive discovery from years of wet-lab iteration to weeks—creating the core thesis behind March EXP I."
      ]
    },
    {
      id: "rivalz-and-ava-2026-cohort",
      type: "newsletter",
      badge: "Cohort & Deal News",
      badgeClass: "pill-navy-outline",
      date: "2026",
      readTime: "Dispatch",
      author: "TMG & AVA Teams",
      title: "Rivalz Series A & 2026 Aggie Venture Accelerator Cohort Spotlights",
      summary:
        "Highlighting TMG's Series A lead in AI-extrusion platform Rivalz alongside 2026 AVA spinouts Pharm to Food, SinewUS, and ThriveSpan.",
      body: [
        "The March Group led the Series A in Rivalz—scaling an AI-driven extrusion platform that reduces R&D costs by 75% and brings nutritionally superior snacks to market in 6 months.",
        "In the 2026 Aggie Venture Accelerator Cohort, TMG is backing three standout UC Davis spinouts: Pharm to Food (multi-omics molecular intelligence), SinewUS (connected tendon training with Dr. Keith Baar), and ThriveSpan (Mayo-validated metabolic diagnostics for GLP-1 users).",
        "Together with March EXP I ($50M), TMG supports founders from first lab spinout through Series B expansion."
      ]
    }
  ];

  // Scroll Progress Line
  const scrollProgressEl = document.getElementById("scroll-progress");
  function updateScrollProgress() {
    if (!scrollProgressEl) return;
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - doc.clientHeight;
    const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
    scrollProgressEl.style.width = `${pct}%`;
  }
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();

  // Interactive Hero Capital Map Ring
  const ringShare = document.getElementById("ring-share");
  const ringTitle = document.getElementById("ring-title");
  const ringCheck = document.getElementById("ring-check");
  const ringNote = document.getElementById("ring-note");
  const sectorTriggers = document.querySelectorAll("[data-sector-idx]");

  function setActiveCapitalSector(idx) {
    const item = CAPITAL_MAP[idx];
    if (!item) return;
    if (ringShare) ringShare.textContent = item.share;
    if (ringTitle) ringTitle.textContent = item.title;
    if (ringCheck) ringCheck.textContent = item.check;
    if (ringNote) ringNote.textContent = item.note;

    sectorTriggers.forEach((el) => {
      el.classList.toggle("is-active", Number(el.dataset.sectorIdx) === idx);
    });
  }

  sectorTriggers.forEach((el) => {
    const idx = Number(el.dataset.sectorIdx);
    el.addEventListener("mouseenter", () => setActiveCapitalSector(idx));
    el.addEventListener("focus", () => setActiveCapitalSector(idx));
    el.addEventListener("click", () => setActiveCapitalSector(idx));
  });

  // Portfolio Bento Spotlight + Directory Rendering
  const bentoSpotlight = document.getElementById("bento-spotlight");
  const portfolioGrid = document.getElementById("portfolio-grid");
  const portfolioEmpty = document.getElementById("portfolio-empty");
  const portfolioSearch = document.getElementById("portfolio-search");
  const filterBtns = document.querySelectorAll("[data-filter]");
  let activeSector = "all";
  let searchQuery = "";

  function renderSpotlight() {
    if (!bentoSpotlight) return;
    const showSpotlight = activeSector === "all" && searchQuery.trim() === "";
    bentoSpotlight.hidden = !showSpotlight;
    if (!showSpotlight) return;

    const featured = PORTFOLIO.filter((p) => p.spotlight);
    bentoSpotlight.innerHTML = featured
      .map(
        (company) => `
      <article class="spotlight-card">
        <div class="spotlight-head">
          <div class="spotlight-title">
            <div class="company-logo">${company.monogram}</div>
            <div>
              <span class="mono-label">Flagship Spotlight</span>
              <h3>${company.name}</h3>
            </div>
          </div>
          <span class="pill pill-amber">${company.sectorLabel}</span>
        </div>
        <p>${company.tagline}</p>
        <div class="spotlight-foot">
          <span class="dir-stage">${company.stage} · ${company.hq}</span>
          <button type="button" class="card-action-btn" data-company-id="${company.id}">
            Company Brief &rarr;
          </button>
        </div>
      </article>
    `
      )
      .join("");
  }

  function renderPortfolio() {
    renderSpotlight();
    if (!portfolioGrid) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = PORTFOLIO.filter((item) => {
      const matchesSector = activeSector === "all" || item.sector === activeSector;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.details.toLowerCase().includes(q) ||
        item.sectorLabel.toLowerCase().includes(q) ||
        item.hq.toLowerCase().includes(q);
      return matchesSector && matchesQuery;
    });

    portfolioGrid.innerHTML = "";
    if (filtered.length === 0) {
      portfolioEmpty.hidden = false;
      return;
    }
    portfolioEmpty.hidden = true;

    filtered.forEach((company) => {
      const row = document.createElement("article");
      row.className = "dir-row";
      row.innerHTML = `
        <div class="dir-company">
          <div class="company-logo">${company.monogram}</div>
          <div>
            <strong>${company.name}</strong>
            <small>${company.tagline}</small>
          </div>
        </div>
        <div><span class="pill pill-subtle">${company.sectorLabel}</span></div>
        <div class="dir-stage">${company.stage}</div>
        <div class="dir-hq">${company.hq}</div>
        <div>
          <button type="button" class="card-action-btn" data-company-id="${company.id}">
            Company Brief &rarr;
          </button>
        </div>
      `;
      portfolioGrid.appendChild(row);
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSector = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderPortfolio();
    });
  });

  if (portfolioSearch) {
    portfolioSearch.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderPortfolio();
    });
  }

  // Thesis Pillar Tabs
  const pillarTabs = document.querySelectorAll("[data-pillar]");
  const pillarPanels = document.querySelectorAll(".pillar-panel");

  pillarTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const idx = tab.dataset.pillar;
      pillarTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      pillarPanels.forEach((panel, i) => {
        const match = String(i) === idx;
        panel.hidden = !match;
        panel.classList.toggle("is-active", match);
      });
    });
  });

  // Perspectives & Track Record Switcher
  let quoteIndex = 0;
  const quoteTextEl = document.getElementById("active-quote-text");
  const quoteNameEl = document.getElementById("active-quote-name");
  const quoteRoleEl = document.getElementById("active-quote-role");
  const quoteInitialsEl = document.getElementById("active-quote-initials");
  const quoteTagEl = document.getElementById("active-quote-tag");
  const quotePills = document.querySelectorAll("[data-quote]");

  function setQuote(index) {
    quoteIndex = (index + PERSPECTIVES.length) % PERSPECTIVES.length;
    const item = PERSPECTIVES[quoteIndex];
    if (quoteTextEl) quoteTextEl.textContent = item.text;
    if (quoteNameEl) quoteNameEl.textContent = item.name;
    if (quoteRoleEl) quoteRoleEl.textContent = item.role;
    if (quoteInitialsEl) quoteInitialsEl.textContent = item.initials;
    if (quoteTagEl) quoteTagEl.textContent = item.tag;

    quotePills.forEach((pill, i) => {
      const active = i === quoteIndex;
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-selected", String(active));
    });
  }

  quotePills.forEach((pill) => {
    pill.addEventListener("click", () => setQuote(Number(pill.dataset.quote)));
  });

  document.getElementById("prev-quote")?.addEventListener("click", () => setQuote(quoteIndex - 1));
  document.getElementById("next-quote")?.addEventListener("click", () => setQuote(quoteIndex + 1));

  // Ecosystem Updates Rendering & Filtering
  const updatesGrid = document.getElementById("updates-grid");
  const updateFilterBtns = document.querySelectorAll("[data-update-filter]");
  let activeUpdateType = "all";

  function renderUpdates() {
    if (!updatesGrid) return;
    const items = UPDATES.filter(
      (u) => activeUpdateType === "all" || u.type === activeUpdateType
    );
    updatesGrid.innerHTML = "";

    items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "update-card";
      card.innerHTML = `
        <div class="update-meta">
          <span class="pill ${item.badgeClass}">${item.badge}</span>
          <span class="update-date">${item.date}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
        <div class="update-foot">
          <span>${item.author} · ${item.readTime}</span>
          <button type="button" class="card-action-btn" data-update-id="${item.id}">
            Read &rarr;
          </button>
        </div>
      `;
      updatesGrid.appendChild(card);
    });
  }

  updateFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeUpdateType = btn.dataset.updateFilter;
      updateFilterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderUpdates();
    });
  });

  // Modal Controller
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalDialog = modalBackdrop?.querySelector(".modal-dialog");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close");
  let lastFocusedEl = null;

  function openModal(html) {
    if (!modalBackdrop || !modalBody) return;
    lastFocusedEl = document.activeElement;
    modalBody.innerHTML = html;
    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    modalDialog?.focus();
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  modalCloseBtn?.addEventListener("click", closeModal);
  modalBackdrop?.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop && !modalBackdrop.hidden) {
      closeModal();
    }
  });

  // Delegate clicks for Portfolio Brief, Update Reader, Disclosures & Pitch Form
  document.addEventListener("click", (e) => {
    const companyBtn = e.target.closest("[data-company-id]");
    if (companyBtn) {
      const company = PORTFOLIO.find((c) => c.id === companyBtn.dataset.companyId);
      if (company) {
        openModal(`
          <span class="pill">${company.sectorLabel}</span>
          <h2 id="modal-title" style="margin-top:12px;">${company.name}</h2>
          <div class="modal-meta-row">
            <span class="pill pill-amber">${company.stage}</span>
            <span class="pill pill-subtle">${company.hq}</span>
          </div>
          <p style="font-size:1.04rem;font-weight:600;margin-bottom:12px;">${company.tagline}</p>
          <p style="color:var(--navy-muted);margin-bottom:16px;">${company.details}</p>
          <p style="font-size:0.9rem;margin-bottom:16px;"><strong>Context &amp; Ecosystem:</strong> ${company.coInvestors}</p>
          <blockquote class="pillar-quote">&ldquo;${company.founderNote}&rdquo;</blockquote>
        `);
      }
      return;
    }

    const updateBtn = e.target.closest("[data-update-id]");
    if (updateBtn) {
      const post = UPDATES.find((u) => u.id === updateBtn.dataset.updateId);
      if (post) {
        const paragraphs = post.body.map((p) => `<p>${p}</p>`).join("");
        openModal(`
          <span class="pill ${post.badgeClass}">${post.badge}</span>
          <h2 id="modal-title" style="margin-top:12px;">${post.title}</h2>
          <div class="modal-meta-row">
            <span class="mono-label">${post.author}</span>
            <span class="mono-label">· ${post.date}</span>
            <span class="mono-label">· ${post.readTime}</span>
          </div>
          <div class="modal-article-body">${paragraphs}</div>
        `);
      }
      return;
    }

    if (e.target.closest("#open-disclosures")) {
      openModal(`
        <span class="pill pill-subtle">Legal &amp; Regulatory</span>
        <h2 id="modal-title" style="margin-top:12px;">Important Disclosures</h2>
        <div class="modal-article-body">
          <p><strong>Informational Purposes Only:</strong> This website relates to The March Group ("TMG"), March EXP I LP ("EXP I"), and Aggie Venture Accelerator I, LP ("AVA I"). Nothing herein constitutes an offer to sell or a solicitation of an offer to buy any security or investment product.</p>
          <p><strong>UC Davis Relationship:</strong> The University of California, Davis runs the Aggie Venture Accelerator program from which AVA I sources its investments. UC Davis is not the sponsor, manager, or general partner of either Fund, takes no part in investment decisions, and does not endorse or guarantee either Fund.</p>
          <p><strong>Prior Track Records:</strong> Certain historical case studies (such as Celsius and prior Mars/Philips/UC initiatives) relate to investments and operating leadership by individual principals at prior firms or institutions, and are not guarantees of future Fund results.</p>
        </div>
      `);
      return;
    }

    const pitchTrigger = e.target.closest("[data-open-pitch]");
    if (pitchTrigger) {
      const isPartner = pitchTrigger.dataset.pitchMode === "partner";
      openModal(`
        <span class="pill pill-amber">${isPartner ? "Ecosystem+ & Co-Investment" : "Direct Submission"}</span>
        <h2 id="modal-title" style="margin-top:12px;">${
          isPartner ? "Partner With The March Group" : "Connect With The March Group"
        }</h2>
        <p style="color:var(--navy-muted);margin-top:8px;">
          ${
            isPartner
              ? "Connect regarding co-investment syndicates, corporate pilots, or UC Davis ecosystem collaboration."
              : "Share your venture or university spinout for March EXP I (Seed–Series B) or Aggie Venture Accelerator I (Pre-Seed)."
          }
        </p>
        <form class="pitch-form" id="pitch-form" novalidate>
          <label>
            Your Name
            <input type="text" name="name" required placeholder="Alex Rivera" />
          </label>
          <label>
            Work Email
            <input type="email" name="email" required placeholder="alex@company.com" />
          </label>
          <label>
            ${isPartner ? "Organization" : "Company / Lab Spinout Name"}
            <input type="text" name="org" required placeholder="${
              isPartner ? "Partner Organization" : "Precision Bio Inc."
            }" />
          </label>
          <label>
            ${isPartner ? "Collaboration Area" : "Relevant Fund / Stage"}
            <select name="stage">
              ${
                isPartner
                  ? `<option>Co-Investment Syndicate</option>
                     <option>Corporate / Industry Pilot</option>
                     <option>UC Davis / Research Alliance</option>
                     <option>Institutional LP Inquiry</option>`
                  : `<option>Aggie Venture Accelerator I (Pre-Seed · UC Davis)</option>
                     <option>March EXP I (Series Seed – Series B)</option>
                     <option>General Ecosystem Intro</option>`
              }
            </select>
          </label>
          <label>
            Deck Link or Brief Overview
            <textarea name="notes" rows="3" required placeholder="https://... or 2–3 sentences on your technology and healthspan focus"></textarea>
          </label>
          <button type="submit" class="btn btn-primary btn-full">Submit to TMG &rarr;</button>
          <p class="form-feedback" id="pitch-feedback" role="status" aria-live="polite"></p>
        </form>
      `);

      const pitchForm = document.getElementById("pitch-form");
      const pitchFeedback = document.getElementById("pitch-feedback");
      pitchForm?.addEventListener("submit", (ev) => {
        ev.preventDefault();
        const data = new FormData(pitchForm);
        const email = String(data.get("email") || "").trim();
        const name = String(data.get("name") || "").trim();
        const notes = String(data.get("notes") || "").trim();

        if (!name || !email.includes("@") || !notes) {
          pitchFeedback.textContent = "Please fill in your name, a valid email, and a short note.";
          pitchFeedback.className = "form-feedback is-error";
          return;
        }
        pitchFeedback.textContent =
          "Submitted! For direct partner follow-up, you can also reach chris@marchfund.com or harold@marchfund.com.";
        pitchFeedback.className = "form-feedback is-success";
        pitchForm.reset();
      });
    }
  });

  // Newsletter Form
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterEmail = document.getElementById("newsletter-email");
  const newsletterFeedback = document.getElementById("newsletter-feedback");

  newsletterForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = newsletterEmail?.value.trim() || "";
    if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      newsletterFeedback.textContent = "Please enter a valid email address.";
      newsletterFeedback.className = "form-feedback is-error";
      newsletterEmail?.focus();
      return;
    }
    newsletterFeedback.textContent = `Subscribed (${val})! You'll receive upcoming TMG & AVA dispatches.`;
    newsletterFeedback.className = "form-feedback is-success";
    newsletterForm.reset();
  });

  // Mobile Menu Toggle
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  menuToggle?.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    if (mobileNav) mobileNav.hidden = isExpanded;
  });

  mobileNav?.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => {
      menuToggle?.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    });
  });

  // Reveal on Scroll
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Initialize Dynamic Views
  setActiveCapitalSector(0);
  renderPortfolio();
  renderUpdates();
})();
