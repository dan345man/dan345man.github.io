/* ==========================================================================
   Dan Li T. Gozo — Locked-In Ember Dark Portfolio Controller
   ========================================================================== */

(function () {
  const data = typeof RESUME_DATA !== "undefined" ? RESUME_DATA : null;
  const root = document.getElementById("app-root");
  const printSheet = document.getElementById("print-sheet");
  if (!data || !root) return;

  let toastTimer = null;
  let cmdSelectedIndex = 0;
  let filteredCommands = [];

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("visible"), 2200);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(`Copied ${label || text}`),
        () => showToast(`${label || text}`)
      );
    } else {
      showToast(`${label || text}`);
    }
  }

  function copyEmail() {
    copyText(data.profile.email, data.profile.email);
  }

  function copyDiscord() {
    const handle = data.profile.discord || "@serienen";
    copyText(handle, `Discord: ${handle}`);
  }

  function cubeSvg(orange = true) {
    const top = orange ? "#f27444" : "#353030";
    const left = orange ? "#e05a2b" : "#262222";
    const right = orange ? "#b44019" : "#191616";
    return `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <polygon points="32,6 58,20 32,34 6,20" fill="${top}"/>
      <polygon points="6,20 32,34 32,58 6,44" fill="${left}"/>
      <polygon points="58,20 32,34 32,58 58,44" fill="${right}"/>
    </svg>`;
  }

  function skillSvg(id) {
    const icons = {
      python: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3c-3 0-4 1.2-4 3v2h5v1H7c-2 0-3 1.5-3 4s1 4 3 4h2v-2.5c0-1.5 1-2.5 2.5-2.5h4c1.5 0 2.5-1 2.5-2.5V6c0-1.8-1.5-3-4-3Z"/><path d="M12 21c3 0 4-1.2 4-3v-2h-5v-1h6c2 0 3-1.5 3-4s-1-4-3-4h-2v2.5c0 1.5-1 2.5-2.5 2.5h-4C7 12 6 13 6 14.5V18c0 1.8 1.5 3 4 3Z"/><circle cx="10" cy="6" r="0.8" fill="currentColor"/><circle cx="14" cy="18" r="0.8" fill="currentColor"/></svg>`,
      java: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 10h10v5a5 5 0 0 1-10 0v-5Z"/><path d="M16 11h2a2 2 0 0 1 0 4h-2"/><path d="M5 19h12"/><path d="M9 6c0-1 1-1.5 1-2.5"/><path d="M13 6c0-1 1-1.5 1-2.5"/></svg>`,
      js: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="3"/><text x="12" y="16" text-anchor="middle" fill="currentColor" stroke="none" font-size="9" font-family="Inter, sans-serif" font-weight="800">JS</text></svg>`,
      ts: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="3"/><text x="12" y="16" text-anchor="middle" fill="currentColor" stroke="none" font-size="9" font-family="Inter, sans-serif" font-weight="800">TS</text></svg>`,
      express: `<svg width="36" height="36" viewBox="0 0 36 24" fill="none"><text x="18" y="17" text-anchor="middle" fill="currentColor" font-size="14" font-family="Space Grotesk, sans-serif" font-weight="700" letter-spacing="-0.5">ex</text></svg>`,
      sqlite: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>`,
      docker: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="9" width="3" height="3"/><rect x="8" y="9" width="3" height="3"/><rect x="12" y="9" width="3" height="3"/><rect x="8" y="5" width="3" height="3"/><rect x="12" y="5" width="3" height="3"/><path d="M2 13h17c1.5 0 2.8-.6 3-1.8-.8-.6-1.8-.7-2.6-.3-.2-1-.9-1.7-1.7-2.2"/><path d="M2 13c.3 4.2 3.3 7 8 7 5.5 0 9.4-3 10.6-7"/></svg>`,
      gcp: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6.5 18h11a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.7 7.6 4.5 4.5 0 0 0 6.5 18Z"/><circle cx="12" cy="12.5" r="2"/></svg>`,
      pytorch: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M16.5 7.5a6.5 6.5 0 1 1-9.2 0L12 3"/><circle cx="15.8" cy="5.2" r="1.2" fill="currentColor" stroke="none"/></svg>`,
      ml: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="6" cy="7" r="2"/><circle cx="6" cy="17" r="2"/><circle cx="12" cy="12" r="2.2"/><circle cx="18" cy="7" r="2"/><circle cx="18" cy="17" r="2"/><line x1="7.7" y1="8.2" x2="10.2" y2="10.5"/><line x1="7.7" y1="15.8" x2="10.2" y2="13.5"/><line x1="13.8" y1="10.5" x2="16.3" y2="8.2"/><line x1="13.8" y1="13.5" x2="16.3" y2="15.8"/></svg>`,
      llm: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3Z"/><circle cx="19" cy="5" r="1" fill="currentColor"/></svg>`,
      git: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><line x1="6" y1="8.5" x2="6" y2="15.5"/><path d="M18 8.5c0 4-3 5.5-9.5 5.5"/></svg>`,
    };
    return icons[id] || icons.git;
  }

  function renderPage() {
    const p = data.profile;
    const isMac = /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent);
    const socialSvgs = {
      github: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
      linkedin: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`,
      email: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
      discord: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19.27 5.33A17.2 17.2 0 0 0 14.95 4c-.19.33-.4.78-.55 1.14a16 16 0 0 0-4.8 0C9.45 4.78 9.23 4.33 9.04 4a17.2 17.2 0 0 0-4.32 1.33C2 9.42 1.26 13.4 1.63 17.32a17.4 17.4 0 0 0 5.3 2.68c.43-.58.81-1.2 1.14-1.85a11.3 11.3 0 0 1-1.8-.86c.15-.11.3-.22.44-.34a12.3 12.3 0 0 0 10.58 0c.14.12.29.23.44.34-.57.34-1.18.63-1.8.86.33.65.71 1.27 1.14 1.85a17.3 17.3 0 0 0 5.3-2.68c.44-4.54-.75-8.48-3.1-11.99ZM8.68 14.9c-1.03 0-1.88-.95-1.88-2.12s.83-2.12 1.88-2.12c1.05 0 1.9.95 1.88 2.12 0 1.17-.83 2.12-1.88 2.12Zm6.64 0c-1.03 0-1.88-.95-1.88-2.12s.83-2.12 1.88-2.12c1.05 0 1.9.95 1.88 2.12 0 1.17-.83 2.12-1.88 2.12Z"/></svg>`,
    };

    root.innerHTML = `
      <div class="em-progress-bar" id="em-progress" aria-hidden="true"></div>
      <div class="em-edge-fade em-edge-top" aria-hidden="true"></div>
      <div class="em-edge-fade em-edge-bottom" aria-hidden="true"></div>
      <div class="em-ambient-orb orb-a" aria-hidden="true"></div>
      <div class="em-ambient-orb orb-b" aria-hidden="true"></div>

      <div class="em-outer">
        <!-- Edge-anchored 3D isometric cubes floating in place -->
        <div class="em-cube c1" aria-hidden="true">${cubeSvg(true)}</div>
        <div class="em-cube c2" aria-hidden="true">${cubeSvg(true)}</div>
        <div class="em-cube c3" aria-hidden="true">${cubeSvg(true)}</div>
        <div class="em-cube c4" aria-hidden="true">${cubeSvg(true)}</div>
        <div class="em-cube c5" aria-hidden="true">${cubeSvg(true)}</div>
        <div class="em-cube c6" aria-hidden="true">${cubeSvg(false)}</div>

        <div class="em-frame">
          <div class="em-sheet">
            <header class="em-nav">
              <button type="button" class="em-menu-btn" id="em-menu-toggle" aria-label="Toggle navigation menu">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="15" y2="18"/></svg>
              </button>

              <a href="#em-top" class="em-brand">
                <span class="em-brand-dark">${esc(p.brandLeft)}</span><span class="em-brand-orange">${esc(p.brandRight)}</span>
              </a>

              <nav class="em-nav-links">
                <a href="#em-about">About</a>
                <a href="#em-experience">Experience</a>
                <a href="#em-education">Education</a>
                <a href="#em-works">Projects</a>
                <a href="#em-skills">Skills</a>
                <a href="#em-contact">Contact</a>
                <button type="button" class="em-cmd-btn" data-action="open-cmd" title="Quick commands">${isMac ? "⌘K" : "Ctrl K"}</button>
              </nav>
            </header>

            <div class="em-nav-drawer" id="em-drawer">
              <a href="#em-about">About me</a>
              <a href="#em-experience">Experience</a>
              <a href="#em-education">Education</a>
              <a href="#em-works">Featured Works</a>
              <a href="#em-skills">My Skills</a>
              <a href="#em-blog">Competitions</a>
              <a href="#em-contact">Get in touch</a>
              <button type="button" data-action="print" style="color:#e05a2b;padding:6px 11px;font-weight:600;">Download PDF ↓</button>
            </div>

            <!-- Hero -->
            <section id="em-top" class="em-hero">
              <div class="em-social-rail">
                <div class="em-social-icons">
                  ${p.links
                    .map((l) =>
                      l.type === "email"
                        ? `<button type="button" title="${esc(l.label)}" data-action="copy-email">${socialSvgs.email}</button>`
                        : l.type === "discord"
                        ? `<button type="button" title="${esc(l.label)}" data-action="copy-discord">${socialSvgs.discord}</button>`
                        : `<a href="${l.url}" target="_blank" rel="noopener noreferrer" title="${esc(l.label)}">${socialSvgs[l.type] || socialSvgs.github}</a>`
                    )
                    .join("")}
                </div>
                <a href="#em-about" class="em-scroll-cue mono">&lsaquo; scroll down</a>
              </div>

              <div class="em-reveal is-visible">
                <div class="em-live-pill">
                  <span class="em-pulse-dot" aria-hidden="true"></span>
                  <span>${esc(p.availability)}</span>
                </div>
                <div class="em-hello">Hello · <span class="mono" style="color:#e05a2b;">${esc(p.username || "LarpKing")}</span></div>
                <h1 class="em-hero-title">I&rsquo;m <strong>${esc(p.name)}</strong></h1>
                <p class="em-hero-sub">${esc(p.heroSubtitle)}</p>
                <div class="em-cta-row">
                  <a href="#em-works" class="em-btn-orange">Explore Projects</a>
                  <button type="button" class="em-btn-ghost" data-action="print">Resume PDF ↓</button>
                </div>
              </div>

              <div class="em-hero-visual em-reveal is-visible" style="--delay:120ms;">
                <div class="em-hero-aura" aria-hidden="true"></div>
                <img
                  class="em-hero-img"
                  src="${esc(p.heroImage)}"
                  alt="3D illustration of a Back-End Developer coding with headphones"
                  onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"
                />
                <div class="em-hero-fallback" style="display:none;">
                  <div style="font-size:44px;">&lt;/&gt;</div>
                  <div style="font-size:12px;color:#a8a29e;">BACK-END ARCHITECT</div>
                </div>
              </div>
            </section>

            <!-- About Me -->
            <section id="em-about" class="em-section">
              <div class="em-about-grid">
                <div class="em-avatar-col em-reveal">
                  <div class="em-portrait-card">
                    <img
                      class="em-portrait-img"
                      src="${esc(p.portraitImage || "assets/avatar.jpg")}"
                      alt="${esc(p.username || "LarpKing")} cartoon avatar"
                    />
                  </div>
                  <div class="em-discord-badge">
                    <div class="em-discord-user">
                      <span class="em-pulse-dot" aria-hidden="true"></span>
                      <strong>${esc(p.username || "LarpKing")}</strong>
                    </div>
                    <button type="button" class="em-discord-pill mono" data-action="copy-discord" title="Click to copy Discord handle">
                      ${socialSvgs.discord}
                      <span>${esc(p.discord || "@serienen")}</span>
                    </button>
                  </div>
                </div>

                <div class="em-reveal" style="--delay:80ms;">
                  <div class="em-about-eyebrow">About me</div>
                  <h2 class="em-about-headline">
                    ${esc(p.aboutHeadlineBefore)} <span>${esc(p.aboutHighlight)}</span> ${esc(p.aboutHeadlineAfter)}
                  </h2>
                  <p class="em-about-copy">${esc(p.summary)}</p>

                  <div class="em-stats-strip">
                    ${p.stats
                      .map(
                        (st) => `
                      <div class="em-stat em-spot-card">
                        <strong>${esc(st.value)}</strong>
                        <span>${esc(st.label)}</span>
                      </div>
                    `
                      )
                      .join("")}
                  </div>
                </div>
              </div>
            </section>

            <!-- Experience -->
            <section id="em-experience" class="em-section">
              <h2 class="em-sec-title em-reveal">Work Experience</h2>
              <div class="em-exp-list">
                ${data.experience
                  .map(
                    (job, i) => `
                  <article class="em-exp-card em-spot-card em-reveal" style="--delay:${i * 75}ms;">
                    <div class="em-exp-top">
                      <h3>${esc(job.role)} · <span>${esc(job.company)}</span></h3>
                      <span class="em-exp-period">${esc(job.period)} · ${esc(job.location)}</span>
                    </div>
                    <p style="margin:8px 0 0;color:#b4aeaa;font-size:14.2px;">${esc(job.summary)}</p>
                    <ul class="em-exp-bullets">${job.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
                    <div class="em-pill-row">
                      ${job.stack.map((s) => `<span class="em-pill">${esc(s)}</span>`).join("")}
                    </div>
                  </article>
                `
                  )
                  .join("")}
              </div>
            </section>

            <!-- Education -->
            <section id="em-education" class="em-section">
              <h2 class="em-sec-title em-reveal">Education</h2>
              <div class="em-exp-list">
                ${data.education
                  .map(
                    (ed, i) => `
                  <article class="em-exp-card em-spot-card em-reveal" style="--delay:${i * 75}ms;">
                    <h3 style="margin:0;font-size:17.5px;color:#ffffff;">${esc(ed.title)}</h3>
                    ${!ed.bullets?.length && ed.sub ? `<p style="margin:5px 0 0;color:#e05a2b;font-size:14.5px;font-weight:500;">${esc(ed.sub)}</p>` : ""}
                    <div class="em-exp-period" style="margin-top:6px;">${esc(ed.meta)}</div>
                    ${
                      ed.bullets?.length
                        ? `<div class="mono" style="margin-top:14px;font-size:11.5px;color:#e05a2b;text-transform:uppercase;letter-spacing:0.06em;">${esc(ed.bulletsLabel || "Details")}</div>
                           <ul class="em-exp-bullets">${ed.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`
                        : ""
                    }
                  </article>
                `
                  )
                  .join("")}
              </div>
            </section>

            <!-- Featured Works -->
            <section id="em-works" class="em-section">
              <h2 class="em-sec-title em-reveal">Featured Works</h2>
              <div class="em-works-grid">
                ${data.projects
                  .map(
                    (pr, i) => `
                  <article class="em-work-card em-spot-card em-reveal" style="--delay:${i * 80}ms;">
                    <div>
                      <h3>${esc(pr.name)}</h3>
                      <span class="em-work-metric">
                        ${pr.metric.toLowerCase().includes("live") ? '<span class="em-pulse-dot" aria-hidden="true"></span>' : pr.metric.toLowerCase().includes("progress") ? '<span class="em-pulse-dot orange" aria-hidden="true"></span>' : ""}
                        ${esc(pr.year)} · ${esc(pr.metric)}
                      </span>
                      <p>${esc(pr.description)}</p>
                      <div class="em-pill-row">
                        ${pr.stack.map((s) => `<span class="em-pill">${esc(s)}</span>`).join("")}
                      </div>
                    </div>
                    <div class="em-work-actions">
                      ${
                        pr.liveUrl && pr.liveUrl !== pr.repoUrl && pr.liveUrl.startsWith("http")
                          ? `<a class="em-work-btn" href="${pr.liveUrl}" target="_blank" rel="noopener noreferrer">${esc(pr.ctaLabel || "Live Demo")} ↗</a>
                             <a class="em-work-btn-ghost" href="${pr.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
                          : `<a class="em-work-btn" href="${pr.repoUrl}" ${pr.repoUrl.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>${esc(pr.ctaLabel || "View Repo")}</a>`
                      }
                    </div>
                  </article>
                `
                  )
                  .join("")}
              </div>
            </section>

            <!-- My Skills -->
            <section id="em-skills" class="em-section">
              <h2 class="em-sec-title center em-reveal">My Skills</h2>
              <p class="em-sec-sub em-reveal">Core stack highlights — switch tabs below to explore full tools &amp; AI stack</p>
              <div class="em-skills-grid">
                ${data.skillIcons
                  .map(
                    (sk, i) => `
                  <div class="em-skill-item em-reveal" style="--delay:${i * 25}ms;" title="${esc(sk.category)}">
                    <div class="em-skill-icon">${skillSvg(sk.id)}</div>
                    <span class="em-skill-label">${esc(sk.label)}</span>
                  </div>
                `
                  )
                  .join("")}
              </div>

              <div class="em-skill-explorer em-reveal" style="--delay:80ms;">
                <div class="em-skill-tabs" id="em-skill-tabs" role="tablist">
                  ${data.skills
                    .map(
                      (g, idx) =>
                        `<button type="button" class="em-skill-tab ${idx === 0 ? "active" : ""}" data-em-tab="${idx}" role="tab">${esc(g.category)}</button>`
                    )
                    .join("")}
                  <button type="button" class="em-skill-tab" data-em-tab="all" role="tab">Show All</button>
                </div>
                <div class="em-skill-panel" id="em-skill-panel">
                  ${data.skills[0].items.map((item) => `<span class="em-pill">${esc(item)}</span>`).join("")}
                </div>
              </div>
            </section>

            <!-- Competitions & Showcases -->
            <section id="em-blog" class="em-section">
              <h2 class="em-sec-title em-reveal">Competitions &amp; Showcases</h2>
              <div class="em-blog-grid">
                ${data.competitions
                  .map(
                    (w, i) => `
                  <a class="em-blog-card em-spot-card em-reveal" style="--delay:${i * 75}ms;" href="${w.url}">
                    <div class="em-blog-thumb">
                      <span class="em-blog-tag">${esc(w.tag)}</span>
                      <span class="mono" style="font-size:11px;color:rgba(255,255,255,0.45);">&lt;/&gt;</span>
                    </div>
                    <div class="em-blog-body">
                      <h3>${esc(w.title)}</h3>
                      <p style="margin:0;font-size:13px;color:#a8a29e;line-height:1.58;">${esc(w.sub)}</p>
                      <div class="em-blog-foot">
                        <span>${esc(w.meta.split("·")[0].trim())}</span>
                        <span class="em-blog-arrow">↗</span>
                      </div>
                    </div>
                  </a>
                `
                  )
                  .join("")}
              </div>
            </section>

            <!-- Contact -->
            <section id="em-contact" class="em-section">
              <div class="em-contact-grid">
                <div class="em-reveal">
                  <div class="em-contact-badge">${esc(p.initials)}</div>
                  <h2 class="em-sec-title" style="margin-bottom:14px;">Get in touch</h2>
                  <p class="em-about-copy" style="margin-top:0;max-width:42ch;">
                    Open to Back-End Developer, AI Trainer, Data Evaluation, and technical engineering opportunities. Reach out via email, phone, or the message box.
                  </p>
                  <div class="em-contact-info">
                    <div><strong>Username:</strong> <span class="mono" style="color:#f5f2f0;">${esc(p.username || "LarpKing")}</span></div>
                    <div><strong>Discord:</strong> <button type="button" data-action="copy-discord" style="color:#e05a2b;text-decoration:underline;">${esc(p.discord || "@serienen")}</button></div>
                    <div><strong>Email:</strong> <button type="button" data-action="copy-email" style="color:#e05a2b;text-decoration:underline;">${esc(p.email)}</button></div>
                    <div><strong>Phone:</strong> ${esc(p.phone)}</div>
                    <div><strong>GitHub:</strong> <a href="https://github.com/dan345man" target="_blank" rel="noopener noreferrer" style="color:#e05a2b;text-decoration:underline;">github.com/dan345man ↗</a></div>
                    <div><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/danligozo/" target="_blank" rel="noopener noreferrer" style="color:#e05a2b;text-decoration:underline;">linkedin.com/in/danligozo ↗</a></div>
                    <div><strong>Location:</strong> ${esc(p.location)}</div>
                  </div>
                </div>

                <form class="em-form-box em-reveal" style="--delay:90ms;" id="em-contact-form">
                  <div class="em-field">
                    <label for="em-f-name">Name</label>
                    <input id="em-f-name" type="text" placeholder="Your Full Name" required />
                  </div>
                  <div class="em-field">
                    <label for="em-f-email">Email</label>
                    <input id="em-f-email" type="email" placeholder="Your Email Address" required />
                  </div>
                  <div class="em-field">
                    <label for="em-f-sub">Subject</label>
                    <input id="em-f-sub" type="text" placeholder="Back-End Role / Project Inquiry" />
                  </div>
                  <div class="em-field">
                    <label for="em-f-msg">Message</label>
                    <textarea id="em-f-msg" rows="3" placeholder="Type Your Message..." required></textarea>
                  </div>
                  <div class="em-submit-row">
                    <button type="submit" class="em-submit-btn">Send message</button>
                  </div>
                </form>
              </div>
            </section>

            <footer class="em-footer">
              © ${new Date().getFullYear()} ${esc(p.name)} — ${esc(p.role)} · Updated ${esc(p.lastUpdated)}
            </footer>
          </div>
        </div>
      </div>
    `;
  }

  function renderPrintSheet() {
    const p = data.profile;
    const contactItems = [
      p.email,
      p.phone,
      p.location,
      ...p.links.filter((l) => l.url).map((l) => l.url.replace(/^https?:\/\//, "")),
    ];

    printSheet.innerHTML = `
      <header class="ps-header">
        <h1 class="ps-name">${esc(p.name)}</h1>
        <div class="ps-role">${esc(p.role)} — ${esc(p.tagline)}</div>
        <div class="ps-contacts">${esc(contactItems.join("  ·  "))}</div>
        <p class="ps-summary">${esc(p.summary)}</p>
      </header>

      <section class="ps-section">
        <h2>Experience</h2>
        ${data.experience
          .map(
            (job) => `
          <div class="ps-job">
            <div class="ps-job-top">
              <span>${esc(job.role)} — ${esc(job.company)}</span>
              <span class="ps-job-meta">${esc(job.period)} · ${esc(job.location)}</span>
            </div>
            <ul class="ps-bullets">${job.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
          </div>
        `
          )
          .join("")}
      </section>

      <section class="ps-section">
        <h2>Selected Projects</h2>
        <div class="ps-grid-2">
          ${data.projects
            .map(
              (pr) => `
            <div>
              <div class="ps-item-title">${esc(pr.name)} (${esc(pr.metric)})</div>
              <p class="ps-item-desc">${esc(pr.description)} [${esc(pr.stack.join(", "))}]</p>
            </div>
          `
            )
            .join("")}
        </div>
      </section>

      <section class="ps-section">
        <h2>Skills &amp; Education</h2>
        <div class="ps-grid-2">
          <div>
            ${data.skills
              .map((g) => `<div class="ps-item-desc"><strong>${esc(g.category)}:</strong> ${esc(g.items.join(", "))}</div>`)
              .join("")}
          </div>
          <div>
            ${data.education
              .map((ed) => `<div class="ps-item-desc"><strong>${esc(ed.title)}</strong>${ed.sub ? ` — ${esc(ed.sub)}` : ""} (${esc(ed.meta)})</div>`)
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  /* Command Palette */
  function getCommands() {
    const scrollTo = (id) => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    };
    return [
      { label: "Jump to About Me", category: "Navigate", action: () => scrollTo("em-about") },
      { label: "Jump to Work Experience", category: "Navigate", action: () => scrollTo("em-experience") },
      { label: "Jump to Education", category: "Navigate", action: () => scrollTo("em-education") },
      { label: "Jump to Featured Works (BitRoute)", category: "Navigate", action: () => scrollTo("em-works") },
      { label: "Jump to My Skills", category: "Navigate", action: () => scrollTo("em-skills") },
      { label: "Jump to Contact", category: "Navigate", action: () => scrollTo("em-contact") },
      { label: `Copy Email (${data.profile.email})`, category: "Action", action: copyEmail },
      { label: `Copy Discord (${data.profile.discord || "@serienen"})`, category: "Action", action: copyDiscord },
      { label: "Print / Save ATS-Friendly PDF Resume", category: "Action", action: () => window.print() },
      { label: "Open BitRoute Live Demo", category: "Project", action: () => window.open(data.projects[0].liveUrl, "_blank", "noopener,noreferrer") },
      ...data.profile.links
        .filter((l) => l.url)
        .map((l) => ({
          label: `Open ${l.label}`,
          category: "External",
          action: () => window.open(l.url, "_blank", "noopener,noreferrer"),
        })),
    ];
  }

  function openCmdPalette() {
    const modal = document.getElementById("cmd-modal");
    const input = document.getElementById("cmd-input");
    modal.hidden = false;
    input.value = "";
    cmdSelectedIndex = 0;
    renderCmdList("");
    requestAnimationFrame(() => input.focus());
  }

  function closeCmdPalette() {
    document.getElementById("cmd-modal").hidden = true;
  }

  function renderCmdList(query) {
    const list = document.getElementById("cmd-list");
    const q = query.trim().toLowerCase();
    filteredCommands = getCommands().filter(
      (c) => c.label.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)
    );
    if (cmdSelectedIndex >= filteredCommands.length) cmdSelectedIndex = 0;

    if (!filteredCommands.length) {
      list.innerHTML = `<li class="cmd-item"><span>No matching commands</span></li>`;
      return;
    }

    list.innerHTML = filteredCommands
      .map(
        (cmd, idx) => `
      <li class="cmd-item ${idx === cmdSelectedIndex ? "selected" : ""}" data-cmd-idx="${idx}" role="option">
        <span>${cmd.label}</span>
        <span class="cmd-item-cat">${cmd.category}</span>
      </li>
    `
      )
      .join("");

    list.querySelectorAll("[data-cmd-idx]").forEach((item) => {
      item.addEventListener("click", () => {
        const cmd = filteredCommands[Number(item.dataset.cmdIdx)];
        if (cmd) {
          closeCmdPalette();
          cmd.action();
        }
      });
    });
  }

  function initInteractions() {
    const toggleBtn = document.getElementById("em-menu-toggle");
    const drawer = document.getElementById("em-drawer");
    if (toggleBtn && drawer) {
      toggleBtn.addEventListener("click", () => drawer.classList.toggle("open"));
      drawer.querySelectorAll("a").forEach((a) =>
        a.addEventListener("click", () => drawer.classList.remove("open"))
      );
    }

    const tabsWrap = document.getElementById("em-skill-tabs");
    const panelEl = document.getElementById("em-skill-panel");
    if (tabsWrap && panelEl) {
      tabsWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-em-tab]");
        if (!btn) return;
        tabsWrap.querySelectorAll(".em-skill-tab").forEach((t) => t.classList.remove("active"));
        btn.classList.add("active");
        const key = btn.dataset.emTab;
        const items =
          key === "all"
            ? data.skills.flatMap((g) => g.items)
            : (data.skills[Number(key)]?.items || []);
        panelEl.style.animation = "none";
        panelEl.innerHTML = items.map((item) => `<span class="em-pill">${esc(item)}</span>`).join("");
        void panelEl.offsetWidth;
        panelEl.style.animation = "";
      });
    }

    document.querySelectorAll(".em-spot-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });

    // Bi-directional scroll fade: smoothly fades in on screen, fades out when off screen
    const reveals = document.querySelectorAll(".em-reveal");
    if ("IntersectionObserver" in window && reveals.length) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const el = entry.target;
            if (entry.isIntersecting) {
              el.classList.add("is-visible");
              el.classList.remove("is-above", "is-below");
            } else {
              el.classList.remove("is-visible");
              if (entry.boundingClientRect.top < 0) {
                el.classList.add("is-above");
                el.classList.remove("is-below");
              } else {
                el.classList.add("is-below");
                el.classList.remove("is-above");
              }
            }
          });
        },
        { threshold: 0.08, rootMargin: "-4% 0px -4% 0px" }
      );
      reveals.forEach((el) => obs.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }

    const progressEl = document.getElementById("em-progress");
    if (progressEl) {
      const updateBar = () => {
        const doc = document.documentElement;
        const max = Math.max(1, doc.scrollHeight - window.innerHeight);
        const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
        progressEl.style.width = `${pct.toFixed(1)}%`;
      };
      window.addEventListener("scroll", updateBar, { passive: true });
      updateBar();
    }

    const form = document.getElementById("em-contact-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = form.querySelector("#em-f-name").value.trim();
        const subject = form.querySelector("#em-f-sub").value.trim() || `Message from ${name}`;
        const msg = form.querySelector("#em-f-msg").value.trim();
        const mailto = `mailto:${encodeURIComponent(data.profile.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg + "\n\n— " + name)}`;
        showToast(`Opening email draft to ${data.profile.email}...`);
        window.location.href = mailto;
      });
    }

    document.addEventListener("click", (e) => {
      const actEl = e.target.closest("[data-action]");
      if (!actEl) return;
      const act = actEl.dataset.action;
      if (act === "copy-email") copyEmail();
      else if (act === "copy-discord") copyDiscord();
      else if (act === "print") window.print();
      else if (act === "open-cmd") openCmdPalette();
    });

    const cmdModal = document.getElementById("cmd-modal");
    const cmdInput = document.getElementById("cmd-input");
    cmdModal.addEventListener("click", (e) => {
      if (e.target === cmdModal) closeCmdPalette();
    });
    cmdInput.addEventListener("input", () => {
      cmdSelectedIndex = 0;
      renderCmdList(cmdInput.value);
    });

    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (cmdModal.hidden) openCmdPalette();
        else closeCmdPalette();
        return;
      }
      if (!cmdModal.hidden) {
        if (e.key === "Escape") {
          e.preventDefault();
          closeCmdPalette();
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          cmdSelectedIndex = (cmdSelectedIndex + 1) % Math.max(1, filteredCommands.length);
          renderCmdList(cmdInput.value);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          cmdSelectedIndex =
            (cmdSelectedIndex - 1 + Math.max(1, filteredCommands.length)) %
            Math.max(1, filteredCommands.length);
          renderCmdList(cmdInput.value);
        } else if (e.key === "Enter") {
          e.preventDefault();
          const cmd = filteredCommands[cmdSelectedIndex];
          if (cmd) {
            closeCmdPalette();
            cmd.action();
          }
        }
      }
    });
  }

  renderPage();
  renderPrintSheet();
  initInteractions();
})();
