(() => {
  const OWNER_EMAIL = "sofiurrahman702@gmail.com";

  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Live NLE timecode HUD (24 fps style display)
  const tcEl = document.getElementById("liveTimecode");
  if (tcEl) {
    const start = Date.now();
    const pad = (n) => String(n).padStart(2, "0");
    const tick = () => {
      const elapsedMs = Date.now() - start;
      const totalFrames = Math.floor((elapsedMs / 1000) * 24);
      const frames = totalFrames % 24;
      const totalSeconds = Math.floor(totalFrames / 24);
      const seconds = totalSeconds % 60;
      const minutes = Math.floor(totalSeconds / 60) % 60;
      const hours = Math.floor(totalSeconds / 3600) % 24;
      tcEl.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
    };
    tick();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInterval(tick, 125);
    }
  }

  // Top scroll progress timeline
  const progressBar = document.getElementById("scrollProgress");
  if (progressBar) {
    const updateProgress = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      const pct = scrollable > 0 ? (doc.scrollTop / scrollable) * 100 : 0;
      progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
  }

  // Mobile menu
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Filter tabs
  const filterBtns = document.querySelectorAll(".filter-btn");
  const workCards = document.querySelectorAll(".work-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      workCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // Video Lightbox Modal
  const modal = document.getElementById("videoModal");
  const modalIframe = document.getElementById("modalIframe");
  const modalTitle = document.getElementById("modalTitle");
  const modalTag = document.getElementById("modalTag");
  const modalExternal = document.getElementById("modalExternal");

  const openModal = ({ id, title, tag, url }) => {
    if (!modal || !modalIframe || !id) return;
    if (modalTitle) modalTitle.textContent = title || "Video Preview";
    if (modalTag) modalTag.textContent = tag || "16:9 · YOUTUBE";
    if (modalExternal) modalExternal.href = url || `https://youtu.be/${id}`;
    modalIframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    if (!modal || !modalIframe) return;
    modal.hidden = true;
    modalIframe.src = "";
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".js-open-video").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openModal({
        id: trigger.dataset.videoId,
        title: trigger.dataset.videoTitle,
        tag: trigger.dataset.videoTag,
        url: trigger.dataset.videoUrl,
      });
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && !modal.hidden) {
      closeModal();
    }
  });

  // Copy email button
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const original = copyBtn.textContent;
      try {
        await navigator.clipboard.writeText(OWNER_EMAIL);
        copyBtn.textContent = "Copied!";
      } catch {
        const helper = document.createElement("textarea");
        helper.value = OWNER_EMAIL;
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        helper.remove();
        copyBtn.textContent = "Copied!";
      }
      setTimeout(() => {
        copyBtn.textContent = original;
      }, 1800);
    });
  }

  // Project brief composer -> mailto
  const briefForm = document.getElementById("briefForm");
  if (briefForm) {
    briefForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("briefName")?.value.trim() || "Client";
      const type = document.getElementById("briefType")?.value || "Video Editing";
      const format = document.getElementById("briefFormat")?.value || "16:9 Widescreen";
      const details = document.getElementById("briefMessage")?.value.trim() || "";
      const subject = `Video Editing Inquiry — ${type} (${name})`;
      const body = [
        `Hi Sofiur Rahman,`,
        ``,
        `Name: ${name}`,
        `Project Type: ${type}`,
        `Aspect Ratio: ${format}`,
        ``,
        `Project Details:`,
        details,
        ``,
        `Sent via your portfolio website.`,
      ].join("\n");
      window.location.href = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
