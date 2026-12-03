(function () {
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function renderProfile(data) {
    document.title = `${data.name} — ${data.headline}`;
    document.getElementById("brand-initials").textContent = data.initials;
    document.getElementById("brand-name").textContent = data.name;
    document.getElementById("avatar-initials").textContent = data.initials;
    document.getElementById("hero-name").textContent = data.name;
    document.getElementById("card-name").textContent = data.name;
    document.getElementById("card-location").textContent = data.location;
    document.getElementById("hero-availability").textContent = data.availability;
    document.getElementById("hero-headline").textContent = data.headline;
    document.getElementById("hero-subheadline").textContent = data.subheadline;
    document.getElementById("hero-linkedin").href = data.linkedinUrl;
    document.getElementById("footer-name").textContent = data.name;
    document.getElementById("footer-year").textContent = new Date().getFullYear();

    // Highlights
    const highlightList = document.getElementById("highlight-list");
    highlightList.innerHTML = "";
    data.highlights.forEach((item) => {
      const row = el("div", "highlight-item");
      row.appendChild(el("dt", "", item.label));
      row.appendChild(el("dd", "", item.value));
      highlightList.appendChild(row);
    });

    // About
    const aboutContainer = document.getElementById("about-content");
    aboutContainer.innerHTML = "";
    if (data.motto) {
      aboutContainer.appendChild(el("blockquote", "motto-quote", `“${data.motto}”`));
    }
    data.about.forEach((paragraph) => {
      aboutContainer.appendChild(el("p", "", paragraph));
    });

    // Experience
    const expList = document.getElementById("experience-list");
    expList.innerHTML = "";
    data.experience.forEach((item) => {
      const card = el(
        "article",
        `surface-card entry-card${item.isCurrent ? " is-current-role" : ""}`
      );
      const top = el("div", "entry-top");
      top.appendChild(el("h3", "entry-title", item.role));
      top.appendChild(el("span", "entry-period", item.period));

      card.appendChild(top);
      card.appendChild(el("div", "entry-org", `${item.organization} · ${item.location}`));
      card.appendChild(el("p", "entry-summary", item.summary));

      const tags = el("div", "tag-row");
      item.tags.forEach((tag) => tags.appendChild(el("span", "tag", tag)));
      card.appendChild(tags);
      expList.appendChild(card);
    });

    // Education
    const eduList = document.getElementById("education-list");
    eduList.innerHTML = "";
    data.education.forEach((edu) => {
      const card = el("article", "surface-card entry-card");
      const top = el("div", "entry-top");
      top.appendChild(el("h3", "entry-title", edu.degree));
      top.appendChild(el("span", "entry-period", edu.period));

      card.appendChild(top);
      card.appendChild(el("div", "entry-org", `${edu.institution} · ${edu.affiliation}`));
      card.appendChild(el("p", "entry-summary", edu.details));
      eduList.appendChild(card);
    });

    // Focus Areas
    const focusList = document.getElementById("focus-list");
    focusList.innerHTML = "";
    data.focusAreas.forEach((item) => {
      const card = el("article", "surface-card project-card");

      const body = el("div");
      body.appendChild(el("div", "project-cat", item.category));
      body.appendChild(el("h3", "project-title", item.title));
      body.appendChild(el("p", "project-desc", item.description));
      card.appendChild(body);

      const tags = el("div", "tag-row");
      item.stack.forEach((tech) => tags.appendChild(el("span", "tag", tech)));
      card.appendChild(tags);

      focusList.appendChild(card);
    });

    // Skills
    const skillsList = document.getElementById("skills-list");
    skillsList.innerHTML = "";
    data.skillGroups.forEach((group) => {
      const card = el("div", "surface-card");
      card.appendChild(el("h3", "skill-group-title", group.name));
      const pills = el("div", "skill-pills");
      group.items.forEach((skill) => pills.appendChild(el("span", "skill-pill", skill)));
      card.appendChild(pills);
      skillsList.appendChild(card);
    });

    // Contact Actions
    const contactActions = document.getElementById("contact-actions");
    contactActions.innerHTML = "";

    const linkedInBtn = el("a", "btn btn-primary", "Connect on LinkedIn ↗");
    linkedInBtn.href = data.linkedinUrl;
    linkedInBtn.target = "_blank";
    linkedInBtn.rel = "noopener noreferrer";
    contactActions.appendChild(linkedInBtn);

    if (data.email) {
      const emailBtn = el("a", "btn btn-secondary", data.email);
      emailBtn.href = `mailto:${data.email}`;
      contactActions.appendChild(emailBtn);
    }

    if (data.phone && data.phoneHref) {
      const phoneBtn = el("a", "btn btn-secondary", data.phone);
      phoneBtn.href = data.phoneHref;
      contactActions.appendChild(phoneBtn);
    }
  }

  function initControls() {
    document.documentElement.setAttribute("data-template", "editorial");

    const printBtn = document.getElementById("print-btn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");
    if (menuToggle && mainNav) {
      const closeMenu = () => {
        mainNav.classList.remove("is-open");
        menuToggle.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      };

      menuToggle.addEventListener("click", (event) => {
        event.stopPropagation();
        const isOpen = mainNav.classList.toggle("is-open");
        menuToggle.classList.toggle("is-open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
      });

      mainNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
      });

      document.addEventListener("click", (event) => {
        if (
          mainNav.classList.contains("is-open") &&
          !mainNav.contains(event.target) &&
          !menuToggle.contains(event.target)
        ) {
          closeMenu();
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenu();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (window.PROFILE_DATA) {
      renderProfile(window.PROFILE_DATA);
    }
    initControls();
  });
})();
