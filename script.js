/* ============================================================
   Shady Launcher — site behaviour
   No dependencies, no tracking, no network requests.
   ============================================================ */

(function () {
  "use strict";

  /*
   * Set this to the public repository URL before publishing.
   * Example: "https://github.com/your-username/shady-launcher"
   * While empty, the GitHub buttons explain that the repository is not
   * published yet instead of sending visitors to a broken or unrelated page.
   */
  var GITHUB_URL = "https://github.com/DrShady7/shady-launcher-website";

  var doc = document;
  var header = doc.querySelector("[data-header]");
  var navToggle = doc.getElementById("navToggle");
  var navMenu = doc.getElementById("navMenu");
  var toast = doc.getElementById("toast");
  var toastTimer = null;

  function showToast(message) {
    if (!toast) {
      return;
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 4600);
  }

  function isGithubUrl(value) {
    if (!value) {
      return false;
    }
    try {
      var url = new URL(value);
      var isWeb = url.protocol === "https:" || url.protocol === "http:";
      var isGithub = url.hostname === "github.com" || url.hostname === "www.github.com";
      return isWeb && isGithub;
    } catch (error) {
      return false;
    }
  }

  function setupGithubLinks() {
    var links = doc.querySelectorAll("[data-github-link]");
    var configured = isGithubUrl(GITHUB_URL);

    Array.prototype.forEach.call(links, function (link) {
      if (configured) {
        link.setAttribute("href", GITHUB_URL);
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
        return;
      }

      link.setAttribute("href", "https://github.com/");
      link.addEventListener("click", function (event) {
        event.preventDefault();
        showToast("The public GitHub repository is not published yet. It will be linked here once it is available.");
      });
    });
  }

  function setupYear() {
    var year = String(new Date().getFullYear());
    var nodes = doc.querySelectorAll("[data-year]");
    Array.prototype.forEach.call(nodes, function (node) {
      node.textContent = year;
    });
  }

  function setupHeader() {
    if (!header) {
      return;
    }

    function update() {
      if (window.scrollY > 8) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function closeMenu() {
    if (!navToggle || !navMenu) {
      return;
    }
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    navMenu.classList.remove("is-open");
  }

  function setupNav() {
    if (!navToggle || !navMenu) {
      return;
    }

    navToggle.addEventListener("click", function () {
      var isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
      navMenu.classList.toggle("is-open", !isOpen);
    });

    navMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        closeMenu();
      }
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    doc.addEventListener("click", function (event) {
      if (!navMenu.classList.contains("is-open")) {
        return;
      }
      if (navMenu.contains(event.target) || navToggle.contains(event.target)) {
        return;
      }
      closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) {
        closeMenu();
      }
    });
  }

  function setupReveal() {
    var items = doc.querySelectorAll(".reveal");
    if (!items.length) {
      return;
    }

    if (!("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(items, function (item) {
        item.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    Array.prototype.forEach.call(items, function (item) {
      observer.observe(item);
    });
  }

  function init() {
    setupYear();
    setupHeader();
    setupNav();
    setupReveal();
    setupGithubLinks();
  }

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
