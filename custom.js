(function () {
  const heroImages = document.querySelectorAll(
    ".hero-background, .characters-hero-image, .book-gallery img, .map-art, .tiktok-author-portrait img"
  );

  heroImages.forEach((image) => {
    const host = image.closest(".hero, .characters-hero, .book-cover, .map-frame, .tiktok-author-portrait");
    if (!host) return;

    host.classList.add("hero-image-host");
    const progress = document.createElement("span");
    progress.className = "hero-image-loadbar";
    progress.setAttribute("role", "progressbar");
    progress.setAttribute("aria-label", `${image.alt || "Hero"} image loading`);
    host.append(progress);

    const finishLoading = (failed) => {
      host.classList.remove("is-image-loading");
      host.classList.toggle("has-image-error", failed);
      if (failed) {
        progress.classList.add("is-error");
        progress.textContent = "Image failed to load";
      } else {
        progress.remove();
      }
    };

    if (image.complete) {
      finishLoading(image.naturalWidth === 0);
    } else {
      host.classList.add("is-image-loading");
      image.addEventListener("load", () => finishLoading(false), { once: true });
      image.addEventListener("error", () => finishLoading(true), { once: true });
    }
  });

  const newsletter = document.querySelector(".newsletter");
  if (newsletter) {
    const customizeSignupForm = () => {
      const submitButton = newsletter.querySelector(
        '[data-form="900ccd10-f745-11f1-9a9f-6b81a65201a5"] input[type="submit"]'
      );
      if (!submitButton) return false;

      submitButton.value = "Enter the shadows";
      submitButton.setAttribute("aria-label", "Enter the shadows");
      return true;
    };

    if (!customizeSignupForm()) {
      const formObserver = new MutationObserver(() => {
        if (customizeSignupForm()) formObserver.disconnect();
      });
      formObserver.observe(newsletter, { childList: true, subtree: true });
    }
  }

  if (document.body.classList.contains("home-page")) {

      const menuButton = document.querySelector(".menu-button");
      const menuPanel = document.querySelector(".menu-panel");
      const siteHeader = document.querySelector(".site-header");

      const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
      const revealItems = document.querySelectorAll(".book-feature, .world-section > *, .author-card, .newsletter > *");

      if ("IntersectionObserver" in window && !motionPreference.matches) {
        revealItems.forEach((item) => item.classList.add("reveal"));
        const revealObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12 });
        revealItems.forEach((item) => revealObserver.observe(item));
      }

      const updateHeader = () => {
        siteHeader.classList.toggle("scrolled", window.scrollY > 12);
      };

      window.addEventListener("scroll", updateHeader, { passive: true });
      updateHeader();

      const setMenuOpen = (isOpen) => {
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuPanel.setAttribute("aria-hidden", String(!isOpen));
        menuPanel.classList.toggle("open", isOpen);
        document.body.classList.toggle("menu-open", isOpen);
        if (isOpen) menuPanel.querySelector("a").focus();
      };

      menuButton.addEventListener("click", () => {
        setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
      });

      menuPanel.addEventListener("click", (event) => {
        if (event.target instanceof HTMLAnchorElement) {
          setMenuOpen(false);
        }
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
          setMenuOpen(false);
          menuButton.focus();
        }
      });

  }

  if (document.body.classList.contains("book-page")) {

      const menuButton = document.querySelector(".menu-button");
      const menuPanel = document.querySelector(".menu-panel");
      const setMenuOpen = (isOpen) => {
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuPanel.setAttribute("aria-hidden", String(!isOpen));
        menuPanel.classList.toggle("open", isOpen);
        document.body.classList.toggle("menu-open", isOpen);
        if (isOpen) menuPanel.querySelector("a").focus();
      };

      menuButton.addEventListener("click", () => {
        setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
      });

      menuPanel.addEventListener("click", (event) => {
        if (event.target instanceof HTMLAnchorElement) {
          setMenuOpen(false);
        }
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
          setMenuOpen(false);
          menuButton.focus();
        }
      });

      const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
      const revealItems = document.querySelectorAll(".book-detail, .coming-book, .world-section > *, .character-section, .character-card");

      if ("IntersectionObserver" in window && !motionPreference.matches) {
        revealItems.forEach((item) => item.classList.add("reveal"));
        const revealObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12 });
        revealItems.forEach((item) => revealObserver.observe(item));
      }
    
  }

  if (document.body.classList.contains("contact-page")) {

      const menuButton = document.querySelector(".menu-button");
      const menuPanel = document.querySelector(".menu-panel");
      const siteHeader = document.querySelector(".site-header");

      const updateHeader = () => {
        siteHeader.classList.toggle("scrolled", window.scrollY > 12);
      };
      window.addEventListener("scroll", updateHeader, { passive: true });
      updateHeader();

      const setMenuOpen = (isOpen) => {
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuPanel.setAttribute("aria-hidden", String(!isOpen));
        menuPanel.classList.toggle("open", isOpen);
        document.body.classList.toggle("menu-open", isOpen);
        if (isOpen) menuPanel.querySelector("a").focus();
      };

      menuButton.addEventListener("click", () => {
        setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
      });

      menuPanel.addEventListener("click", (event) => {
        if (event.target instanceof HTMLAnchorElement) {
          setMenuOpen(false);
        }
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
          setMenuOpen(false);
          menuButton.focus();
        }
      });
    
  }

  if (document.body.classList.contains("realm-page")) {

      const menuButton = document.querySelector(".menu-button");
      const menuPanel = document.querySelector(".menu-panel");
      const setMenuOpen = (isOpen) => {
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuPanel.setAttribute("aria-hidden", String(!isOpen));
        menuPanel.classList.toggle("open", isOpen);
        document.body.classList.toggle("menu-open", isOpen);
        if (isOpen) menuPanel.querySelector("a").focus();
      };

      menuButton.addEventListener("click", () => {
        setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
      });

      menuPanel.addEventListener("click", (event) => {
        if (event.target instanceof HTMLAnchorElement) setMenuOpen(false);
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
          setMenuOpen(false);
          menuButton.focus();
        }
      });

      const markers = document.querySelectorAll(".map-marker");
      const locationNote = document.querySelector(".location-note");

      markers.forEach((marker) => {
        marker.addEventListener("click", () => {
          const wasExpanded = marker.getAttribute("aria-expanded") === "true";
          markers.forEach((item) => item.setAttribute("aria-expanded", "false"));
          marker.setAttribute("aria-expanded", String(!wasExpanded));
          locationNote.textContent = wasExpanded ? "" : marker.dataset.title;
          if (!wasExpanded) {
            const mapFrame = marker.parentElement;
            const mapRect = mapFrame.getBoundingClientRect();
            const markerRect = marker.getBoundingClientRect();
            const markerX = markerRect.left + markerRect.width / 2 - mapRect.left;
            const markerY = markerRect.top + markerRect.height / 2 - mapRect.top;
            const noteGap = markerRect.width / 2 + 10;
            const availableRight = mapRect.width - markerX - noteGap;
            const availableLeft = markerX - noteGap;
            const side = availableRight >= availableLeft ? "right" : "left";
            locationNote.dataset.side = side;
            locationNote.style.setProperty("--note-x", `${markerX}px`);
            locationNote.style.setProperty("--note-y", `${markerY}px`);
            locationNote.style.setProperty("--note-gap", `${noteGap}px`);
            locationNote.style.setProperty(
              "--note-max-width",
              `${Math.max(100, side === "right" ? availableRight : availableLeft)}px`
            );
          }
          locationNote.classList.toggle("visible", !wasExpanded);
        });
      });

      const godFilters = document.querySelectorAll(".god-filter");
      const godCards = document.querySelectorAll(".god-card");
      const godDirectoryCards = document.querySelectorAll("#god-directory .god-card");
      const godFilterStatus = document.querySelector(".god-filter-status");
      const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

      if ("IntersectionObserver" in window && !motionPreference.matches) {
        const revealItems = document.querySelectorAll(".map-frame, .gods-intro, .god-filters, #god-directory .god-card");
        revealItems.forEach((item) => item.classList.add("reveal"));
        const revealObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12 });
        revealItems.forEach((item) => revealObserver.observe(item));
        const revealPassedItems = () => {
          revealItems.forEach((item) => {
            if (item.getBoundingClientRect().bottom < 0) {
              item.classList.add("is-visible");
              revealObserver.unobserve(item);
            }
          });
        };
        window.addEventListener("scroll", revealPassedItems, { passive: true });
        revealPassedItems();
      }

      godFilters.forEach((filter) => {
        filter.addEventListener("click", () => {
          const domain = filter.dataset.filter;
          let visibleCount = 0;

          godFilters.forEach((button) => {
            button.setAttribute("aria-pressed", String(button === filter));
          });
          godCards.forEach((card) => {
            const isVisible = domain === "all" || card.dataset.domain === domain;
            card.hidden = !isVisible;
          });
          godDirectoryCards.forEach((card) => {
            if (!card.hidden) visibleCount += 1;
          });

          const category = domain === "all" ? "all" : filter.textContent.trim();
          godFilterStatus.textContent = `Showing ${visibleCount} god${visibleCount === 1 ? "" : "s"}${domain === "all" ? "" : ` in ${category}`}.`;
        });
      });
    
  }
})();
