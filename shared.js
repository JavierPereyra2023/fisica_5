(function () {
  const sunSVG = '<path d="M12 3v1M12 20v1M3 12H2M22 12h-1M5.64 5.64l-.71-.71M19.07 19.07l-.71-.71M5.64 18.36l-.71.71M19.07 4.93l-.71.71M12 7a5 5 0 1 0 0 10A5 5 0 0 0 12 7z"/>';
  const moonSVG = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';

  function applyTheme(theme) {
    const isDark = theme !== "light";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");

    const icon = document.getElementById("themeIcon");
    const label = document.getElementById("themeLabel");

    if (icon) {
      icon.innerHTML = isDark ? moonSVG : sunSVG;
    }

    if (label) {
      label.textContent = isDark ? "Claro" : "Oscuro";
    }
  }

  function toggleTheme() {
    const nextTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem("theme", nextTheme);
    applyTheme(nextTheme);
  }

  function setupThemeToggle() {
    const btn = document.getElementById("themeBtn");
    if (!btn) {
      return;
    }

    btn.addEventListener("click", toggleTheme);
    applyTheme(localStorage.getItem("theme") || document.documentElement.getAttribute("data-theme") || "dark");
  }

  function setupNav() {
    document.querySelectorAll(".nav-hamburger").forEach((button) => {
      const menu = button.previousElementSibling;
      if (!menu || !menu.classList.contains("nav-links")) {
        return;
      }

      button.setAttribute("type", "button");
      button.setAttribute("aria-expanded", "false");
      button.addEventListener("click", () => {
        const open = menu.classList.toggle("open");
        button.setAttribute("aria-expanded", open ? "true" : "false");
      });

      menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          menu.classList.remove("open");
          button.setAttribute("aria-expanded", "false");
        });
      });
    });
  }

  function setupTables() {
    document.querySelectorAll(".data-table").forEach((table) => {
      const parent = table.parentElement;
      if (parent && parent.classList.contains("table-scroll")) {
        return;
      }

      const wrapper = document.createElement("div");
      wrapper.className = "table-scroll";
      table.parentNode.insertBefore(wrapper, table);
      wrapper.appendChild(table);
    });
  }

  function setupScrollTop() {
    const btn = document.createElement("button");
    btn.className = "scroll-top-btn";
    btn.setAttribute("type", "button");
    btn.setAttribute("aria-label", "Volver arriba");
    btn.innerHTML = "&#8679;";
    document.body.appendChild(btn);

    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        btn.classList.add("visible");
      } else {
        btn.classList.remove("visible");
      }
    }, { passive: true });

    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function setupFadeInObserver() {
    const elements = document.querySelectorAll(".fade-in");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    elements.forEach((el) => observer.observe(el));
  }

  function setupCloseNavOutside() {
    document.addEventListener("click", (e) => {
      const nav = e.target.closest("nav");
      if (!nav) {
        document.querySelectorAll(".nav-links.open").forEach((menu) => {
          menu.classList.remove("open");
          const hamburger = menu.parentElement
            ? menu.parentElement.querySelector(".nav-hamburger")
            : null;
          if (hamburger) {
            hamburger.setAttribute("aria-expanded", "false");
          }
        });
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    setupThemeToggle();
    setupNav();
    setupTables();
    setupScrollTop();
    setupFadeInObserver();
    setupCloseNavOutside();
  });
})();
