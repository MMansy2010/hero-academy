/* ==========================================================================
   HERO ACADEMY USA — SHARED APP SHELL & PROTOTYPE STATE
   ========================================================================== */

(function () {
  const STORAGE_KEY = "hero_academy_prototype_state_v1";

  const defaultState = {
    completedLessons: ["l1", "l2", "l3", "l4", "l5", "l6", "bl1", "bl2", "bl3", "bl4", "bl5", "fl1"],
    rsvps: ["live-1"],
    savedEvents: ["ev-5"],
    likedPosts: ["post-3"],
    checklistItems: ["chk-1", "chk-2"]
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      return { ...defaultState, ...JSON.parse(raw) };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  window.HeroState = {
    get: loadState,
    toggleLesson(lessonId) {
      const state = loadState();
      const idx = state.completedLessons.indexOf(lessonId);
      if (idx === -1) state.completedLessons.push(lessonId);
      else state.completedLessons.splice(idx, 1);
      saveState(state);
      return idx === -1;
    },
    isLessonCompleted(lessonId) {
      return loadState().completedLessons.includes(lessonId);
    },
    toggleRsvp(sessionId) {
      const state = loadState();
      const idx = state.rsvps.indexOf(sessionId);
      if (idx === -1) state.rsvps.push(sessionId);
      else state.rsvps.splice(idx, 1);
      saveState(state);
      return idx === -1;
    },
    isRsvped(sessionId) {
      return loadState().rsvps.includes(sessionId);
    },
    toggleSavedEvent(eventId) {
      const state = loadState();
      const idx = state.savedEvents.indexOf(eventId);
      if (idx === -1) state.savedEvents.push(eventId);
      else state.savedEvents.splice(idx, 1);
      saveState(state);
      return idx === -1;
    },
    isEventSaved(eventId) {
      return loadState().savedEvents.includes(eventId);
    },
    toggleLikePost(postId) {
      const state = loadState();
      const idx = state.likedPosts.indexOf(postId);
      if (idx === -1) state.likedPosts.push(postId);
      else state.likedPosts.splice(idx, 1);
      saveState(state);
      return idx === -1;
    },
    isPostLiked(postId) {
      return loadState().likedPosts.includes(postId);
    },
    toggleChecklist(itemId) {
      const state = loadState();
      const idx = state.checklistItems.indexOf(itemId);
      if (idx === -1) state.checklistItems.push(itemId);
      else state.checklistItems.splice(idx, 1);
      saveState(state);
      return idx === -1;
    },
    isChecklistChecked(itemId) {
      return loadState().checklistItems.includes(itemId);
    }
  };

  window.showToast = function (message) {
    let toast = document.getElementById("globalToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "globalToast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 3200);
  };

  const NAV_ITEMS = [
    {
      section: "Learning Path",
      links: [
        { id: "dashboard", label: "Student Dashboard", href: "index.html", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>` },
        { id: "library", label: "Study Library", href: "library.html", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>` },
        { id: "course", label: "Course Details", href: "course.html?id=business-credit-architecture", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>` },
        { id: "lesson", label: "Lesson Player", href: "lesson.html?course=business-credit-architecture&lesson=bl6", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8" fill="currentColor"/></svg>` }
      ]
    },
    {
      section: "Live & Fellowship",
      links: [
        { id: "calendar", label: "Community Calendar", href: "calendar.html", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>` },
        { id: "live", label: "Live Sessions", href: "live.html", pill: "Next", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>` },
        { id: "replays", label: "Session Replays", href: "replays.html", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/><line x1="19" y1="3" x2="19" y2="21"/></svg>` },
        { id: "community", label: "Community", href: "community.html", pill: "4", pillGold: true, icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>` }
      ]
    },
    {
      section: "Faculty & Creator Tools",
      links: [
        { id: "admin", label: "Admin Dashboard", href: "admin.html", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>` },
        { id: "lesson-editor", label: "Lesson Editor", href: "lesson-editor.html", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>` },
        { id: "video-settings", label: "Admin Video Settings", href: "admin-video-settings.html", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>` },
        { id: "reports", label: "Admin Reports", href: "admin-reports.html", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>` },
        { id: "memberships", label: "Creator Memberships", href: "creator-memberships.html", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>` },
        { id: "platform-admin", label: "Platform Admin", href: "platform-admin.html", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>` }
      ]
    }
  ];

  window.initAcademyShell = function ({ activePage, breadcrumb }) {
    const shell = document.querySelector(".app-shell");
    if (!shell) return;

    if (!document.querySelector('link[rel="icon"]')) {
      const fav = document.createElement("link");
      fav.rel = "icon";
      fav.type = "image/svg+xml";
      fav.href = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%234A0E17'/%3E%3Ctext x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' fill='%23D8B46C' font-family='Georgia,serif' font-weight='bold' font-size='28'%3EHA%3C/text%3E%3C/svg%3E";
      document.head.appendChild(fav);
    }

    const ADMIN_PAGES = ["admin", "lesson-editor", "video-settings", "reports", "memberships", "platform-admin"];
    const isAdminContext = ADMIN_PAGES.includes(activePage);
    const scripture = window.HERO_DATA?.student?.scriptureOfWeek || {
      ref: "Proverbs 21:5",
      text: "The plans of the diligent lead surely to abundance."
    };
    const student = window.HERO_DATA?.student || { name: "Marcus Vance", initials: "MV", cohort: "Autumn Stewardship Cohort" };

    // Build Sidebar
    const sidebar = document.createElement("aside");
    sidebar.className = "sidebar";
    sidebar.id = "academySidebar";
    sidebar.innerHTML = `
      <a href="index.html" class="sidebar-brand">
        <div class="brand-crest">HA</div>
        <div>
          <div class="brand-text-title">Hero Academy</div>
          <div class="brand-text-sub">USA • Faith &amp; Finance</div>
        </div>
      </a>
      <nav class="sidebar-nav" aria-label="Primary Navigation">
        ${NAV_ITEMS.map(group => `
          <div>
            <div class="nav-section-label">${group.section}</div>
            <div class="nav-list">
              ${group.links.map(link => `
                <a href="${link.href}" class="nav-link ${activePage === link.id ? "active" : ""}">
                  ${link.icon}
                  <span>${link.label}</span>
                  ${link.pill ? `<span class="nav-pill ${link.pillGold ? "gold" : ""}">${link.pill}</span>` : ""}
                </a>
              `).join("")}
            </div>
          </div>
        `).join("")}
      </nav>
      <div class="sidebar-footer">
        <div class="sidebar-stewardship-box">
          <div class="verse-ref">${scripture.ref}</div>
          <p>“${scripture.text}”</p>
        </div>
      </div>
    `;

    
    // Backdrop for mobile drawer
    const backdrop = document.createElement("button");
    backdrop.className = "sidebar-backdrop";
    backdrop.id = "sidebarBackdrop";
    backdrop.type = "button";
    backdrop.setAttribute("aria-label", "Close navigation");

    // Build Topbar inside main-wrapper
    const mainWrapper = shell.querySelector(".main-wrapper");
    const topbar = document.createElement("header");
    topbar.className = "topbar";
    topbar.innerHTML = `
      <div class="topbar-left">
        <button class="mobile-menu-btn" id="mobileMenuBtn" type="button" aria-label="Open navigation">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
        <div class="topbar-breadcrumb">
          <span>Hero Academy USA</span>
          <span>/</span>
          <strong>${breadcrumb}</strong>
        </div>
      </div>
      <div class="topbar-search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input type="search" id="globalQuickSearch" placeholder="Search courses, replays, topics..." aria-label="Quick search">
      </div>
      <div class="topbar-right">
        <span class="prototype-badge" title="Interactive frontend prototype; progress and RSVPs are stored locally in your browser.">
          <span class="dot"></span>
          Interactive Prototype
        </span>
        <a href="${isAdminContext ? "index.html" : "admin.html"}" class="user-chip" title="Switch between Student & Admin view">
          <div class="user-avatar">${isAdminContext ? "AD" : student.initials}</div>
          <div class="user-meta">
            <div class="user-meta-name">${isAdminContext ? "Admin Portal" : student.name}</div>
            <div class="user-meta-role">${isAdminContext ? "Faculty & Operations" : student.cohort}</div>
          </div>
        </a>
      </div>
    `;

    // Footer
    const footer = document.createElement("footer");
    footer.className = "academy-footer";
    footer.innerHTML = `
      <div class="academy-footer-disclaimer">
        <strong>Hero Academy USA</strong> — Faith-based financial stewardship &amp; credit education.
        Educational curriculum only: we do not promise credit-score increases, specific underwriting outcomes, or guaranteed funding.
        Video playback, live rooms, and progress tracking are interactive prototype simulations.
      </div>
      <div>&copy; 2026 Hero Academy USA</div>
    `;

    shell.prepend(backdrop);
    shell.prepend(sidebar);
    mainWrapper.prepend(topbar);
    mainWrapper.appendChild(footer);

    // Mobile drawer accessibility
    const menuBtn = document.getElementById("mobileMenuBtn");
    const navLinks = sidebar.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );

    const openDrawer = () => {
      sidebar.classList.add("open");
      backdrop.classList.add("open");
      menuBtn.setAttribute("aria-expanded", "true");
      menuBtn.setAttribute("aria-controls", "academySidebar");

      const firstLink = sidebar.querySelector(".sidebar-brand");
      firstLink?.focus();
    };

    const closeDrawer = () => {
      const wasOpen = sidebar.classList.contains("open");
      sidebar.classList.remove("open");
      backdrop.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");

      if (wasOpen) menuBtn.focus();
    };

    menuBtn?.setAttribute("aria-expanded", "false");
    menuBtn?.setAttribute("aria-controls", "academySidebar");

    menuBtn?.addEventListener("click", () => {
      if (sidebar.classList.contains("open")) closeDrawer();
      else openDrawer();
    });

    backdrop.addEventListener("click", closeDrawer);

    document.addEventListener("keydown", (e) => {
      if (!sidebar.classList.contains("open")) return;

      if (e.key === "Escape") {
        e.preventDefault();
        closeDrawer();
        return;
      }

      if (e.key === "Tab") {
        const focusable = [...sidebar.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )].filter(el => el.getClientRects().length > 0);

        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && (document.activeElement === first ||
            !sidebar.contains(document.activeElement))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    // Quick search redirect to library with query
    const quickSearch = document.getElementById("globalQuickSearch");
    quickSearch?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && quickSearch.value.trim()) {
        window.location.href = `library.html?q=${encodeURIComponent(quickSearch.value.trim())}`;
      }
    });

    // Global modal backdrop click & Escape key close
    document.querySelectorAll(".modal-backdrop").forEach(modal => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("open");
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop.open").forEach(m => m.classList.remove("open"));
      }
    });
  };
})();
