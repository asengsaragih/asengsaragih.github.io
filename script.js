(() => {
  "use strict";

  const supportedLanguages = ["id", "en"];
  const params = new URLSearchParams(window.location.search);
  const requestedLanguage = params.get("lang");
  const language = supportedLanguages.includes(requestedLanguage) ? requestedLanguage : "en";
  const currentYear = document.querySelector("#current-year");
  const experienceList = document.querySelector("#experience-list");
  const skillsList = document.querySelector("#skills-list");
  const educationList = document.querySelector("#education-list");

  document.documentElement.lang = language;
  if (requestedLanguage !== language) {
    params.set("lang", language);
    const normalizedUrl = `${window.location.pathname}?${params.toString()}${window.location.hash}`;
    window.history.replaceState({}, "", normalizedUrl);
  }

  const copy = {
    en: {
      "nav.about": "About",
      "nav.experience": "Experience",
      "nav.skills": "Skills",
      "nav.education": "Education",
      "nav.contact": "Contact",
      "hero.eyebrow": "Backend Developer · Bandung, Indonesia",
      "hero.experienceCta": "View experience",
      "sections.about": "About",
      "sections.experience": "Experience",
      "sections.skills": "Skills",
      "sections.education": "Education",
      "sections.contact": "Contact",
      "experience.intro": "Selected roles across backend, Android, and web development.",
      "contact.invitation": "For professional opportunities and collaboration, reach out by email or connect on LinkedIn.",
      "footer.backToTop": "Back to top",
      "ui.emailCta": "Send an email",
      "ui.loading": "Loading content…",
      "ui.menuOpen": "Open navigation menu",
      "ui.menuClose": "Close navigation menu",
      "ui.dataError": "Portfolio content could not be loaded. Please reload the page or contact me by email."
    },
    id: {
      "nav.about": "Tentang",
      "nav.experience": "Pengalaman",
      "nav.skills": "Keahlian",
      "nav.education": "Pendidikan",
      "nav.contact": "Kontak",
      "hero.eyebrow": "Backend Developer · Bandung, Indonesia",
      "hero.experienceCta": "Lihat pengalaman",
      "sections.about": "Tentang",
      "sections.experience": "Pengalaman",
      "sections.skills": "Keahlian",
      "sections.education": "Pendidikan",
      "sections.contact": "Kontak",
      "experience.intro": "Pengalaman terpilih di bidang backend, Android, dan pengembangan web.",
      "contact.invitation": "Untuk peluang profesional dan kolaborasi, hubungi saya melalui email atau LinkedIn.",
      "footer.backToTop": "Kembali ke atas",
      "ui.emailCta": "Kirim email",
      "ui.loading": "Memuat konten…",
      "ui.menuOpen": "Buka menu navigasi",
      "ui.menuClose": "Tutup menu navigasi",
      "ui.dataError": "Konten portfolio tidak dapat dimuat. Muat ulang halaman atau hubungi saya melalui email."
    }
  };

  function localized(value) {
    if (value && typeof value === "object") return value[language] || value.en || "";
    return value ?? "";
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function applyCopy() {
    document.querySelectorAll("[data-copy]").forEach((node) => {
      const key = node.dataset.copy;
      if (key === "profile.headline") {
        const value = window.portfolioData?.profile?.headline;
        if (value) node.textContent = localized(value);
      } else if (key === "profile.summary") {
        const value = window.portfolioData?.profile?.summary;
        if (value) node.textContent = localized(value);
      }
      else node.textContent = copy[language][key] || "";
    });

    document.querySelectorAll(".language-link").forEach((link) => {
      const active = link.getAttribute("lang") === language;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
      link.href = `${window.location.pathname}?lang=${link.getAttribute("lang")}${window.location.hash}`;
    });

    const toggle = document.querySelector(".menu-toggle");
    if (toggle) toggle.setAttribute("aria-label", copy[language]["ui.menuOpen"]);
    document.title = language === "id" ? "Aldi Saragih — Backend Developer" : "Aldi Saragih — Backend Developer";
    document.querySelector('meta[name="description"]').content = language === "id"
      ? "Portfolio Aldi Saragih, Backend Developer yang berfokus pada PHP, Laravel, dan SQL."
      : "Portfolio of Aldi Saragih, Backend Developer focused on PHP, Laravel, and SQL.";
  }

  function renderExperience(items) {
    experienceList.replaceChildren();
    items.forEach((item) => {
      const article = element("article", "experience-item");
      const meta = element("div", "experience-meta");
      meta.append(element("p", "experience-org", item.organization));
      const period = localized(item.period);
      if (period) meta.append(element("p", "", period));
      const location = localized(item.location);
      if (location) meta.append(element("p", "", location));

      const content = element("div", "experience-content");
      content.append(element("h3", "", localized(item.role)));
      content.append(element("p", "", localized(item.description)));
      if (Array.isArray(item.highlights) && item.highlights.length) {
        const list = element("ul", "experience-highlights");
        item.highlights.forEach((highlight) => list.append(element("li", "", localized(highlight))));
        content.append(list);
      }
      if (Array.isArray(item.technologies) && item.technologies.length) {
        const technologies = element("div", "technology-list");
        technologies.setAttribute("aria-label", language === "id" ? "Teknologi" : "Technologies");
        item.technologies.forEach((technology) => technologies.append(element("span", "", technology)));
        content.append(technologies);
      }
      article.append(meta, content);
      experienceList.append(article);
    });
  }

  function renderSkills(groups) {
    skillsList.replaceChildren();
    groups.forEach((group) => {
      const section = element("section", "skill-group");
      section.append(element("h3", "", localized(group.category)));
      const list = element("ul", "skill-items");
      group.items.forEach((skill) => list.append(element("li", "", skill)));
      section.append(list);
      skillsList.append(section);
    });
  }

  function renderEducation(items) {
    educationList.replaceChildren();
    items.forEach((item) => {
      const article = element("article", "education-item");
      const details = element("div", "");
      details.append(element("h3", "", localized(item.degree)));
      details.append(element("p", "", item.institution));
      const location = localized(item.location);
      if (location) details.append(element("p", "", location));
      article.append(details);
      const period = localized(item.period);
      if (period) article.append(element("p", "education-period", period));
      educationList.append(article);
    });
  }

  function showDataError() {
    [experienceList, skillsList, educationList].forEach((container) => {
      const message = element("p", "error-message", copy[language]["ui.dataError"]);
      container.replaceChildren(message);
    });
  }

  currentYear.textContent = String(new Date().getFullYear());
  applyCopy();

  fetch("data.json")
    .then((response) => {
      if (!response.ok) throw new Error(`Could not load data.json (${response.status})`);
      return response.json();
    })
    .then((data) => {
      window.portfolioData = data;
      applyCopy();
      renderExperience(data.experience || []);
      renderSkills(data.skills || []);
      renderEducation(data.education || []);
    })
    .catch(() => showDataError());

  document.querySelectorAll(".language-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (link.getAttribute("lang") === language) {
        event.preventDefault();
        return;
      }
      event.preventDefault();
      const targetLanguage = link.getAttribute("lang");
      window.location.assign(`${window.location.pathname}?lang=${targetLanguage}${window.location.hash}`);
    });
  });

  document.querySelectorAll("#site-navigation a[href^='#']").forEach((link) => {
    link.addEventListener("click", () => {
      const menu = document.querySelector("#site-navigation");
      if (menu.classList.contains("show") && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  document.querySelector("#site-navigation")?.addEventListener("show.bs.collapse", () => {
    document.querySelector(".menu-toggle")?.setAttribute("aria-label", copy[language]["ui.menuClose"]);
  });
  document.querySelector("#site-navigation")?.addEventListener("hidden.bs.collapse", () => {
    document.querySelector(".menu-toggle")?.setAttribute("aria-label", copy[language]["ui.menuOpen"]);
  });
})();
