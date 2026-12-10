const PROJECTS = {
  hostelhub: {
    badge: "Full-Stack Web App",
    title: "HostelHub — Smart Hostel Management System",
    desc: "A full-stack web application designed to digitize and streamline hostel operations—from room allocation and fee tracking to security gate logs and student grievance management.",
    highlights: [
      "Structured ER database design for students, rooms, fees, and gate logs",
      "React-based dashboard for wardens and students",
      "Node.js backend APIs for real-time room & grievance tracking"
    ],
    tech: ["React", "Node.js", "JavaScript", "ER Architecture"],
    url: "https://github.com/tanmaytv05/hostelproject"
  },
  servicebridge: {
    badge: "Marketplace Platform",
    title: "ServiceBridge — Local Service Connection Platform",
    desc: "A web application prototype connecting customers who need home services with nearby service professionals, featuring quotation comparison and platform oversight.",
    highlights: [
      "Customers describe jobs and compare quotations from nearby professionals",
      "Approved professionals discover eligible requests and submit pricing",
      "Admin panel for pro verification, categories, and Razorpay checkout"
    ],
    tech: ["JavaScript", "Node.js", "Razorpay", "Role-Based Access"],
    url: "https://github.com/tanmaytv05/service-bridge"
  },
  agriconnect: {
    badge: "AI & Hackathon",
    title: "AgriConnect AI — Agricultural Marketplace",
    desc: "An AI-powered agricultural trading and bidding platform built for Avishkar that connects Indian farmers directly with buyers through transparent competitive bidding.",
    highlights: [
      "Real-time comparison between Government MSP and local mandi rates",
      "Multilingual voice communication to bridge language barriers",
      "Transparent bidding & transport cost visibility for higher farmer net profit"
    ],
    tech: ["JavaScript", "AI Market Intel", "Multilingual Voice", "Avishkar"],
    url: "https://github.com/tanmaytv05/avishkar_ctrl_alt_delulu"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const yearEl = document.getElementById("year");
  const scrollProgress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  const toastEl = document.getElementById("toast");

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Toast helper
  let toastTimer;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  // Mobile navigation drawer
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Cursor spotlight on cards
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  // Scroll progress & back-to-top
  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;
    if (backToTop) backToTop.classList.toggle("visible", scrollTop > 420);
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Active nav highlight on scroll
  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = document.querySelectorAll(".nav-links a[data-nav]");
  if ("IntersectionObserver" in window && sections.length) {
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navAnchors.forEach((a) => {
              a.classList.toggle("active", a.getAttribute("data-nav") === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => navObs.observe(sec));
  }

  // Project category filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        card.classList.toggle("hidden", !(filter === "all" || category === filter));
      });
    });
  });

  // Project detail modal
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalList = document.getElementById("modalList");
  const modalTech = document.getElementById("modalTech");
  const modalRepoLink = document.getElementById("modalRepoLink");

  function closeModal() {
    if (modal) modal.hidden = true;
    document.body.style.overflow = "";
  }

  function openProjectModal(key) {
    const data = PROJECTS[key];
    if (!data || !modal) return;
    if (modalBadge) modalBadge.textContent = data.badge;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalDesc) modalDesc.textContent = data.desc;
    if (modalRepoLink) modalRepoLink.href = data.url;
    if (modalList) {
      modalList.innerHTML = data.highlights.map((item) => `<li>${item}</li>`).join("");
    }
    if (modalTech) {
      modalTech.innerHTML = data.tech.map((t) => `<span>${t}</span>`).join("");
    }
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  document.querySelectorAll(".project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.getAttribute("data-project")));
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // College Memories horizontal scroll + lightbox
  const memoriesTrack = document.getElementById("memoriesTrack");
  const memPrev = document.getElementById("memPrev");
  const memNext = document.getElementById("memNext");
  const lightbox = document.getElementById("photoLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  if (memoriesTrack && memPrev && memNext) {
    const getStep = () => {
      const firstCard = memoriesTrack.querySelector(".memory-card");
      return firstCard ? firstCard.offsetWidth + 18 : 308;
    };

    memPrev.addEventListener("click", () => {
      memoriesTrack.scrollBy({ left: -getStep(), behavior: "smooth" });
    });
    memNext.addEventListener("click", () => {
      memoriesTrack.scrollBy({ left: getStep(), behavior: "smooth" });
    });

    // Auto-scroll one card at a time, pause on hover/touch/lightbox
    let autoPaused = false;
    memoriesTrack.addEventListener("mouseenter", () => { autoPaused = true; });
    memoriesTrack.addEventListener("mouseleave", () => { autoPaused = false; });
    memoriesTrack.addEventListener("touchstart", () => { autoPaused = true; }, { passive: true });
    memoriesTrack.addEventListener("touchend", () => { autoPaused = false; }, { passive: true });

    setInterval(() => {
      if (autoPaused || (lightbox && !lightbox.hidden)) return;
      const atEnd = memoriesTrack.scrollLeft + memoriesTrack.clientWidth >= memoriesTrack.scrollWidth - 8;
      if (atEnd) {
        memoriesTrack.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        memoriesTrack.scrollBy({ left: getStep(), behavior: "smooth" });
      }
    }, 3200);
  }

  function closeLightbox() {
    if (lightbox) lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".memory-card").forEach((card) => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      const title = card.querySelector("figcaption strong")?.textContent || "";
      const sub = card.querySelector("figcaption span")?.textContent || "";
      if (!img || !lightbox || !lightboxImg) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      if (lightboxCaption) lightboxCaption.textContent = sub ? `${title} — ${sub}` : title;
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeLightbox();
      if (navLinks && menuToggle) {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    }
  });

  // Copy email to clipboard
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast("Email copied to clipboard!");
      } catch {
        showToast("Could not copy automatically.");
      }
    });
  });

  // Contact form mailto handoff
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName")?.value.trim() || "";
      const email = document.getElementById("senderEmail")?.value.trim() || "";
      const message = document.getElementById("senderMessage")?.value.trim() || "";

      if (!name || !email || !message) {
        if (formStatus) formStatus.textContent = "Please fill out all fields.";
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:4pm24cs160@pestrust.edu.in?subject=${subject}&body=${body}`;

      if (formStatus) {
        formStatus.textContent = "Opening your email client with the pre-filled message...";
      }
      showToast("Opening email client...");
    });
  }

  // Scroll reveal animation
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // Progressive GitHub repo count refresh
  const repoCountEl = document.getElementById("repoCount");
  if (repoCountEl) {
    fetch("https://api.github.com/users/tanmaytv05")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.public_repos === "number") {
          repoCountEl.textContent = String(data.public_repos);
        }
      })
      .catch(() => {});
  }
});
