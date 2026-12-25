/**
 * Talents Academy, Mysuru — Application Logic
 * Includes:
 * - Auto-closing logo loading intro animation (~1.85s) + skip button
 * - Rich scroll reveal choreography & parallax glow layers
 * - Course filtering, live search & subtle 3D card hover tilt
 * - WhatsApp student registration & live Supabase admin sync
 */

const CONFIG = {
  instituteName: "Talents Academy",
  city: "Mysuru",
  phones: ["8971443447", "8088532413"],
  whatsappNumber: "918971443447",
  address: "Bogadi, Gaddige Main Road, Mysuru, Karnataka, India - 570026",
  timings: "Monday to Saturday, 10:30 AM to 7:00 PM",
  mapQuery: "Bogadi, Gaddige Main Road, Mysuru, Karnataka, India 570026",
  youtubeChannelLink: "https://youtube.com/@mahimaster02?si=K8CcGYFs4j-Nahb9",
  facebookLink: "https://www.facebook.com/share/1CniY18PRj/",
  instagramLink: "https://www.instagram.com/talents_academysuru?knvt=YnNpYmF1YXZyM3Jv",
  email: "talentsacademytam15@gmail.com",
  courses: [
    {
      name: "8th to 10th – State Board / CBSE",
      description: "Academic coaching for Classes 8 to 10 across Karnataka State Board and CBSE, with concept clarity and exam-focused practice.",
      iconKey: "book", category: "school", tag: "School", mode: "Offline Batches", accent: "#2563eb", iconBg: "#eff6ff"
    },
    {
      name: "NIOS",
      description: "Academic guidance and subject support for NIOS learners seeking flexible schooling and exam success.",
      iconKey: "cap", category: "school", tag: "Open School", mode: "Guided Coaching", accent: "#4f46e5", iconBg: "#eef2ff"
    },
    {
      name: "PUC Commerce",
      description: "Commerce stream coaching for 1st & 2nd PUC students with clear concepts, Accountancy practice, and exam preparation.",
      iconKey: "chart", category: "school", tag: "PUC", mode: "Offline Batches", accent: "#16a34a", iconBg: "#f0fdf4"
    },
    {
      name: "PUC Science",
      description: "Science stream coaching in Physics, Chemistry, Mathematics, and Biology with structured problem-solving.",
      iconKey: "atom", category: "school", tag: "PUC", mode: "Offline Batches", accent: "#2563eb", iconBg: "#eff6ff"
    },
    {
      name: "Basic Computer",
      description: "Learn essential computer skills, digital fundamentals, MS Office, and everyday practical applications.",
      iconKey: "laptop", category: "tech", tag: "Computer", mode: "Practical Lab", accent: "#0ea5e9", iconBg: "#f0f9ff"
    },
    {
      name: "Tally Prime",
      description: "Practical hands-on training in accounting, GST transactions, vouchers, and business records using Tally Prime.",
      iconKey: "receipt", category: "commerce", tag: "Accounting", mode: "Practical Lab", accent: "#f59e0b", iconBg: "#fffbeb"
    },
    {
      name: "C, C++, Python & Java Programming",
      description: "Master programming fundamentals, coding logic, and problem-solving across C, C++, Python, and Java.",
      iconKey: "code", category: "tech", tag: "Coding", mode: "Hands-On Labs", accent: "#4f46e5", iconBg: "#eef2ff"
    },
    {
      name: "Data Analytics Course",
      description: "Build job-ready data analytics skills and learn how to clean, analyze, visualize, and interpret datasets.",
      iconKey: "bar", category: "tech", tag: "Career Tech", mode: "Project-Based", accent: "#16a34a", iconBg: "#f0fdf4"
    },
    {
      name: "Degree – B.Com., BBA & BCA",
      description: "Subject-focused academic coaching and semester exam preparation for B.Com., BBA, and BCA degree programmes.",
      iconKey: "cap", category: "degree", tag: "Degree", mode: "Semester Coaching", accent: "#2563eb", iconBg: "#eff6ff"
    },
    {
      name: "PGCET – MBA, MCA & M.Com. Subject Courses",
      description: "Targeted subject-wise academic support for PGCET preparation and postgraduate courses including MBA, MCA, and M.Com.",
      iconKey: "layers", category: "degree", tag: "PG & Entrance", mode: "Focused Batches", accent: "#7c3aed", iconBg: "#f5f3ff"
    },
    {
      name: "CA – Chartered Accountant",
      description: "Subject-wise academic guidance, concept depth, and exam preparation support for Chartered Accountant studies.",
      iconKey: "shield", category: "commerce", tag: "Professional", mode: "Expert Mentoring", accent: "#d97706", iconBg: "#fffbeb"
    },
    {
      name: "CMA – Cost and Management Accountant",
      description: "Subject-wise academic guidance and structured preparation for Cost and Management Accountant examinations.",
      iconKey: "bar", category: "commerce", tag: "Professional", mode: "Expert Mentoring", accent: "#d97706", iconBg: "#fffbeb"
    },
    {
      name: "Home Tuition",
      description: "Personalised one-on-one home tuition with subject-wise support and dedicated individual attention for students.",
      iconKey: "home", category: "personal", tag: "1-on-1", mode: "At Your Home", accent: "#16a34a", iconBg: "#f0fdf4"
    },
    {
      name: "Spoken English",
      description: "Improve spoken English, everyday communication, vocabulary, pronunciation, and confidence through guided practice.",
      iconKey: "mic", category: "personal", tag: "Language", mode: "Interactive", accent: "#ea580c", iconBg: "#fff7ed"
    }
  ],
  faculty: [
    {
      name: "S. Harish", role: "Computer Science", qualification: "MCA",
      expBadge: "10+ Yrs Teaching",
      description: "12+ years of real-world industry experience as a Software Engineer.",
      photo: "./assets/faculty-harish-s.webp"
    },
    {
      name: "Basappa C. Salundi", role: "Commerce & Management",
      qualification: "MBA, M.Com., KSET, PGDHR, GDC, (Ph.D.)",
      expBadge: "Author & Scholar",
      description: "Writer and academician focused on Commerce and Management.",
      photo: "./assets/faculty-basappa.webp"
    },
    {
      name: "Manjunatha H.S.", role: "Economics",
      qualification: "M.A., B.Ed., K-SET, (Ph.D.)",
      expBadge: "10 Yrs Teaching",
      description: "Supporting students with focused guidance and strong clarity in Economics.",
      photo: "./assets/faculty-manjunatha.webp"
    },
    {
      name: "Dhanraj D.", role: "Commerce & Management",
      qualification: "M.Com., KSET, NET",
      expBadge: "12 Yrs Experience",
      description: "Dedicated Commerce & Management mentor guiding PUC and Degree learners.",
      photo: "./assets/faculty-dhanraj.webp"
    },
    {
      name: "Dr. Manu N.", role: "Kannada",
      qualification: "M.A., B.Ed., NET, Ph.D.",
      expBadge: "8 Yrs Teaching",
      description: "Kannada language, literature guidance, and exam-focused support.",
      photo: "./assets/faculty-manu.webp"
    },
    {
      name: "Manasa H.", role: "Computer Education",
      qualification: "PGDCA, MCA",
      expBadge: "13 Yrs Teaching",
      description: "Also brings 2 years of experience in an education company.",
      photo: "./assets/faculty-manasa.webp?v=2"
    },
    {
      name: "Ramya S.", role: "Statistics & Mathematics",
      qualification: "M.Sc. Statistics, M.Sc. Maths, KSET, B.Ed.",
      expBadge: "15 Yrs Teaching",
      description: "Guidance in Statistics & Maths for PUC Commerce and Degree programmes.",
      photo: "./assets/faculty-ramya.webp"
    },
    {
      name: "Harish P.", role: "Computer Training",
      qualification: "ITI (COPA), Dip. Office Automation, B.Com.",
      expBadge: "Practical Trainer",
      description: "Hands-on training in computer fundamentals, office tools, and applications.",
      photo: "./assets/faculty-harish-p.webp"
    }
  ]
};

const escapeHtml = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));

let activeCourses = [...CONFIG.courses];
let currentFilter = "all";
let currentSearch = "";

// ---------------------------------------------------------------------
// Auto-Closing Brand Intro Loader
// ---------------------------------------------------------------------
function setupIntroLoader() {
  const loader = document.getElementById("introLoader");
  const skipBtn = document.getElementById("introSkipBtn");

  const revealHero = () => {
    document.body.classList.remove("is-intro-active");
    document.body.classList.add("is-ready");
  };

  if (!loader || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealHero();
    return;
  }

  let closed = false;
  const closeIntro = () => {
    if (closed) return;
    closed = true;
    loader.classList.add("is-closing");
    revealHero();
    setTimeout(() => {
      loader.remove();
    }, 850);
  };

  // Smoothly auto-close after 1.85s
  const timer = setTimeout(closeIntro, 1850);

  if (skipBtn) {
    skipBtn.addEventListener("click", () => {
      clearTimeout(timer);
      closeIntro();
    });
  }
}

// ---------------------------------------------------------------------
// Hydrate Static Contact / Social Info
// ---------------------------------------------------------------------
function hydrateConfig() {
  const primaryPhone = CONFIG.phones[0];
  const waNumber = CONFIG.whatsappNumber;

  document.getElementById("headerBrandName").textContent = CONFIG.instituteName;
  document.getElementById("heroCity").textContent = CONFIG.city;
  document.getElementById("headerPhoneLink").href = `tel:+91${primaryPhone}`;
  document.getElementById("heroCallBtn").href = `tel:+91${primaryPhone}`;
  document.getElementById("heroWhatsappBtn").href = `https://wa.me/${waNumber}?text=${encodeURIComponent("Hello Talents Academy, I want to know about admission.")}`;
  document.getElementById("floatingCallBtn").href = `tel:+91${primaryPhone}`;
  document.getElementById("floatingWhatsappBtn").href = `https://wa.me/${waNumber}?text=${encodeURIComponent("Hello Talents Academy, I want to know about admission.")}`;

  document.getElementById("contactPhones").innerHTML = CONFIG.phones
    .map((p) => `<a class="contact-link" href="tel:+91${escapeHtml(p)}">+91 ${escapeHtml(p)}</a>`)
    .join("");

  const emailEl = document.getElementById("contactEmail");
  emailEl.href = `mailto:${CONFIG.email}`;
  emailEl.textContent = CONFIG.email;

  document.getElementById("contactAddress").textContent = CONFIG.address;
  document.getElementById("contactTimings").textContent = CONFIG.timings;

  const encodedQuery = encodeURIComponent(CONFIG.mapQuery).replace(/%20/g, "+");
  document.getElementById("googleMapIframe").src = `https://www.google.com/maps?q=${encodedQuery}&output=embed`;
  document.getElementById("getDirectionsBtn").href = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;

  document.getElementById("facebookLink").href = CONFIG.facebookLink;
  document.getElementById("instagramLink").href = CONFIG.instagramLink;
  document.getElementById("youtubeLink").href = CONFIG.youtubeChannelLink;

  document.getElementById("footerCopy").textContent = `© 2026 ${CONFIG.instituteName}, ${CONFIG.city}. All rights reserved.`;
}

// ---------------------------------------------------------------------
// Courses Rendering + Filtering + Search + Subtle 3D Tilt
// ---------------------------------------------------------------------
function guessCategory(title = "") {
  const t = title.toLowerCase();
  if (/python|java|coding|computer|data|software|programming|html|web/.test(t)) return "tech";
  if (/tally|ca\b|cma|account|gst/.test(t)) return "commerce";
  if (/degree|b\.com|bba|bca|pgcet|mba|mca|m\.com/.test(t)) return "degree";
  if (/puc|8th|9th|10th|cbse|nios|sslc|school/.test(t)) return "school";
  return "personal";
}

function renderCourseSelect() {
  const select = document.getElementById("courseSelect");
  const prev = select.value;
  select.innerHTML = activeCourses
    .map((c) => `<option value="${escapeHtml(c.name)}">${escapeHtml(c.name)}</option>`)
    .join("");
  if (prev && activeCourses.some((c) => c.name === prev)) select.value = prev;
}

const COURSE_ICONS = {
  book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  cap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>`,
  atom: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2"/><path d="M12 2a10 10 0 0 0 0 20c5.52 0 10-4.48 10-10"/><path d="M2 12h20"/><path d="M12 2c2.5 2.7 4 6.2 4 10s-1.5 7.3-4 10c-2.5-2.7-4-6.2-4-10s1.5-7.3 4-10z"/></svg>`,
  laptop: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/></svg>`,
  receipt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  bar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>`,
  layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  mic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z"/></svg>`
};

const SHELF_META = [
  { key: "school", title: "School & PUC Coaching", dot: "#2563eb" },
  { key: "tech", title: "Computer, Coding & Data Analytics", dot: "#16a34a" },
  { key: "commerce_degree", title: "Commerce, Degree, PGCET & CA / CMA", dot: "#f59e0b", categories: ["commerce", "degree"] },
  { key: "personal", title: "Personalised Home Tuition & Skills", dot: "#4f46e5" }
];

function buildCourseCard(c, idx) {
  const iconSvg = COURSE_ICONS[c.iconKey] || COURSE_ICONS.sparkles;
  return `
    <article class="course-card" style="--card-accent:${escapeHtml(c.accent || "#f59e0b")}; --icon-bg:${escapeHtml(c.iconBg || "#fffbeb")};">
      <div>
        <div class="course-top">
          <span class="course-icon-box" aria-hidden="true">${iconSvg}</span>
          <span class="course-tag">${escapeHtml(c.tag || "Program")}</span>
        </div>
        <h3 class="course-title">${escapeHtml(c.name)}</h3>
        <p class="course-desc">${escapeHtml(c.description || "")}</p>
      </div>
      <div class="course-footer">
        <span class="course-mode">${escapeHtml(c.mode || "Offline / Guided")}</span>
        <a href="#register" class="course-enquire" data-course="${escapeHtml(c.name)}">
          Enquire <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>`;
}

function wireCourseCards(container) {
  container.querySelectorAll("[data-course]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      scrollToRegisterWithCourse(btn.getAttribute("data-course"));
    });
  });

  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    container.querySelectorAll(".course-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-5px)`;
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });
  }
}

function renderCourses() {
  const container = document.getElementById("coursesGrid");
  const emptyMsg = document.getElementById("noCoursesMsg");
  const q = currentSearch.trim().toLowerCase();

  const matchesQuery = (c) =>
    !q ||
    c.name.toLowerCase().includes(q) ||
    (c.description || "").toLowerCase().includes(q) ||
    (c.tag || "").toLowerCase().includes(q);

  // Filtered or Search mode -> crisp flat responsive grid
  if (currentFilter !== "all" || q) {
    const filtered = activeCourses.filter((c) => {
      const catOk = currentFilter === "all" || c.category === currentFilter;
      return catOk && matchesQuery(c);
    });
    if (!filtered.length) {
      container.innerHTML = "";
      emptyMsg.hidden = false;
      return;
    }
    emptyMsg.hidden = true;
    container.innerHTML = `<div class="courses-grid">${filtered.map(buildCourseCard).join("")}</div>`;
    wireCourseCards(container);
    return;
  }

  // Default "All Courses" -> sleek grouped shelves (swipeable on mobile!)
  emptyMsg.hidden = true;
  container.innerHTML = SHELF_META.map((shelf) => {
    const cats = shelf.categories || [shelf.key];
    const items = activeCourses.filter((c) => cats.includes(c.category));
    if (!items.length) return "";
    const colClass = items.length === 2 ? "cols-2" : items.length === 4 ? "cols-4" : "";
    return `
      <div class="course-shelf">
        <div class="shelf-header">
          <div class="shelf-title-group">
            <span class="shelf-dot" style="background:${shelf.dot}" aria-hidden="true"></span>
            <h3 class="shelf-title">${escapeHtml(shelf.title)}</h3>
            <span class="shelf-count">${items.length}</span>
          </div>
          ${items.length > 1 ? `<span class="shelf-swipe-hint" aria-hidden="true">Swipe →</span>` : ""}
        </div>
        <div class="shelf-track ${colClass}">
          ${items.map(buildCourseCard).join("")}
        </div>
      </div>`;
  }).join("");

  wireCourseCards(container);
}

function scrollToRegisterWithCourse(courseName) {
  const select = document.getElementById("courseSelect");
  const section = document.getElementById("register");
  if (select && courseName) {
    select.value = courseName;
    select.classList.add("is-highlighted");
    setTimeout(() => select.classList.remove("is-highlighted"), 1800);
  }
  if (section) section.scrollIntoView({ behavior: "smooth" });
}

function setupCourseControls() {
  const filterWrap = document.getElementById("courseFilters");
  const searchInput = document.getElementById("courseSearch");

  filterWrap.addEventListener("click", (e) => {
    const pill = e.target.closest(".filter-pill");
    if (!pill) return;
    currentFilter = pill.dataset.filter;
    filterWrap.querySelectorAll(".filter-pill").forEach((p) => {
      const active = p === pill;
      p.classList.toggle("is-active", active);
      p.setAttribute("aria-selected", String(active));
    });
    renderCourses();
  });

  searchInput.addEventListener("input", () => {
    currentSearch = searchInput.value;
    renderCourses();
  });
}

// ---------------------------------------------------------------------
// Faculty Rendering
// ---------------------------------------------------------------------
function renderFaculty(list) {
  const grid = document.getElementById("facultyGrid");
  grid.innerHTML = list
    .map((p, idx) => {
      const photoHtml = p.photo
        ? `<img src="${escapeHtml(p.photo)}" alt="${escapeHtml(p.name)}, ${escapeHtml(p.role)} at Talents Academy" class="faculty-photo" loading="lazy" />`
        : `<div class="faculty-photo" style="display:grid;place-items:center;font-size:3rem;background:#eef2f7;">👨‍🏫</div>`;
      return `
        <article class="faculty-card reveal reveal-up" style="--stagger:${(idx % 4) * 75}ms">
          <div class="faculty-photo-wrap">
            ${photoHtml}
            ${p.expBadge ? `<span class="faculty-exp-pill">${escapeHtml(p.expBadge)}</span>` : ""}
          </div>
          <div class="faculty-body">
            <span class="faculty-subject">${escapeHtml(p.role)}</span>
            <h4 class="faculty-name">${escapeHtml(p.name)}</h4>
            <p class="faculty-qual">${escapeHtml(p.qualification || "")}</p>
            ${p.description ? `<p class="faculty-desc">${escapeHtml(p.description)}</p>` : ""}
          </div>
        </article>`;
    })
    .join("");
  observeReveals(grid.querySelectorAll(".reveal"));
}

// ---------------------------------------------------------------------
// Navigation, Scroll Progress & Parallax Layers
// ---------------------------------------------------------------------
function setupNavigationAndScroll() {
  const header = document.getElementById("siteHeader");
  const progress = document.getElementById("scrollProgress");
  const hamburger = document.getElementById("hamburgerBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const parallaxItems = document.querySelectorAll(".parallax-layer");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const closeMenu = () => {
    mobileMenu.classList.remove("is-open");
    hamburger.setAttribute("aria-expanded", "false");
  };

  hamburger.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("is-open");
    hamburger.setAttribute("aria-expanded", String(open));
  });

  mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));

  document.addEventListener("click", (e) => {
    if (mobileMenu.classList.contains("is-open") && !mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
      closeMenu();
    }
  });

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = max > 0 ? `${Math.min((y / max) * 100, 100)}%` : "0%";

      if (!reduced && y < 1200) {
        parallaxItems.forEach((el) => {
          const speed = Number(el.dataset.speed || 0);
          el.style.transform = `translate3d(0, ${(y * speed).toFixed(1)}px, 0)`;
        });
      }
      ticking = false;
    });
  }, { passive: true });
}

// ---------------------------------------------------------------------
// Scroll Reveal Observer & Animated Counters
// ---------------------------------------------------------------------
let revealObserver = null;
function observeReveals(nodes) {
  if (!("IntersectionObserver" in window)) {
    nodes.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
  }
  nodes.forEach((el) => revealObserver.observe(el));
}

function setupCounters() {
  const statsBar = document.querySelector(".stats-bar");
  if (!statsBar || !("IntersectionObserver" in window)) return;
  const cio = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      statsBar.querySelectorAll("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const suffix = el.dataset.suffix || "";
        const start = performance.now();
        const duration = 950;
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = `${Math.round(target * eased)}${suffix}`;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
      cio.disconnect();
    },
    { threshold: 0.35 }
  );
  cio.observe(statsBar);
}

// ---------------------------------------------------------------------
// Registration Form Validation + WhatsApp Submit
// ---------------------------------------------------------------------
function setupRegistrationForm() {
  const form = document.getElementById("registrationForm");
  const studentNameInput = document.getElementById("studentName");
  const parentNameInput = document.getElementById("parentName");
  const mobileInput = document.getElementById("mobileNumber");
  const studentClassInput = document.getElementById("studentClass");
  const courseSelect = document.getElementById("courseSelect");
  const studentMessageInput = document.getElementById("studentMessage");
  const formSuccess = document.getElementById("formSuccess");
  const fallbackLink = document.getElementById("fallbackWhatsappLink");

  const setErr = (input, id, msg) => {
    input.classList.add("is-invalid");
    const el = document.getElementById(id);
    el.textContent = msg;
    el.classList.add("is-visible");
  };

  const clearErr = (input, id) => {
    input.classList.remove("is-invalid");
    const el = document.getElementById(id);
    el.textContent = "";
    el.classList.remove("is-visible");
  };

  studentNameInput.addEventListener("input", () => clearErr(studentNameInput, "studentNameError"));
  mobileInput.addEventListener("input", () => clearErr(mobileInput, "mobileNumberError"));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    formSuccess.classList.remove("is-visible");

    let valid = true;
    const studentName = studentNameInput.value.trim();
    const parentName = parentNameInput.value.trim();
    const cleanMobile = mobileInput.value.trim().replace(/[\s\-()]/g, "").replace(/^\+91/, "");
    const studentClass = studentClassInput.value.trim();
    const selectedCourse = courseSelect.value;
    const message = studentMessageInput.value.trim();

    if (studentName.length < 2) {
      setErr(studentNameInput, "studentNameError", "Please enter the student's full name.");
      valid = false;
    } else clearErr(studentNameInput, "studentNameError");

    if (!/^\d{10}$/.test(cleanMobile)) {
      setErr(mobileInput, "mobileNumberError", "Please enter a valid 10-digit mobile number (e.g., 8971443447).");
      valid = false;
    } else clearErr(mobileInput, "mobileNumberError");

    if (!valid) {
      const firstInvalid = form.querySelector(".is-invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const text =
      `New Student Registration - ${CONFIG.instituteName}\n` +
      `Name: ${studentName}\n` +
      `Parent: ${parentName || "Not provided"}\n` +
      `Mobile: ${cleanMobile}\n` +
      `Class: ${studentClass || "Not provided"}\n` +
      `Course: ${selectedCourse}\n` +
      `Message: ${message || "None"}`;

    const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
    fallbackLink.href = waUrl;
    formSuccess.classList.add("is-visible");

    const win = window.open(waUrl, "_blank", "noopener,noreferrer");
    if (!win || win.closed || typeof win.closed === "undefined") {
      window.location.href = waUrl;
    }
  });
}

// ---------------------------------------------------------------------
// Live Sync from Existing Talents Academy Supabase Admin Panel
// ---------------------------------------------------------------------
async function syncFromSupabase() {
  try {
    const { createClient } = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
    const db = createClient(
      "https://udtfxgzhxwtculcbjmqt.supabase.co",
      "sb_publishable_JzpnHa9OCU246s4b13LT-Q_OEOaZaPJ"
    );

    const [courseRes, peopleRes] = await Promise.all([
      db.from("academy_courses").select("id,title,icon,description").order("created_at", { ascending: true }),
      db.from("academy_resource_persons").select("id,name,subject,qualification,experience,bio,photo_url,is_director").order("is_director", { ascending: false }).order("created_at", { ascending: true })
    ]);

    if (!courseRes.error && Array.isArray(courseRes.data)) {
      const known = new Set(activeCourses.map((c) => c.name.trim().toLowerCase()));
      let added = false;
      courseRes.data.forEach((c) => {
        const title = (c.title || "").trim();
        if (!title || known.has(title.toLowerCase())) return;
        activeCourses.push({
          name: title,
          description: c.description || "",
          iconKey: "sparkles",
          category: guessCategory(title),
          tag: "New Program",
          mode: "Guided Coaching",
          accent: "#2563eb",
          iconBg: "#eff6ff"
        });
        known.add(title.toLowerCase());
        added = true;
      });
      if (added) {
        renderCourses();
        renderCourseSelect();
      }
    }

    if (!peopleRes.error && Array.isArray(peopleRes.data)) {
      const knownNames = new Set([
        "mahendra k.m.",
        ...CONFIG.faculty.map((f) => f.name.trim().toLowerCase())
      ]);
      const extra = peopleRes.data
        .filter((p) => p.name && !knownNames.has(p.name.trim().toLowerCase()))
        .map((p) => ({
          name: p.name,
          role: p.is_director ? "Director" : p.subject || "Resource Person",
          qualification: p.qualification || "",
          expBadge: p.experience || "",
          description: p.bio || "",
          photo: p.photo_url || ""
        }));
      if (extra.length) renderFaculty([...CONFIG.faculty, ...extra]);
    }
  } catch (err) {
    console.info("Live Supabase sync skipped:", err?.message || err);
  }
}

// ---------------------------------------------------------------------
// Init
// ---------------------------------------------------------------------
setupIntroLoader();
hydrateConfig();
renderCourseSelect();
renderCourses();
setupCourseControls();
renderFaculty(CONFIG.faculty);
setupNavigationAndScroll();
observeReveals(document.querySelectorAll(".reveal"));
setupCounters();
setupRegistrationForm();
syncFromSupabase();
