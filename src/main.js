import "swiper/css";
import "swiper/css/pagination";
import "./style.css";

import Swiper from "swiper";
import { Pagination, Autoplay } from "swiper/modules";

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

// =========================================================
// 1. Swiper Carousels (initialized only when present in DOM)
// =========================================================
const swiperInstances = [];

function initSwiper(selector, options) {
  const elements = document.querySelectorAll(selector);
  if (elements.length === 0) return [];

  const created = [];

  elements.forEach((el) => {
    const paginationEl = el.querySelector(".swiper-pagination");

    const instance = new Swiper(el, {
      modules: [Pagination, Autoplay],
      speed: prefersReducedMotion ? 0 : 700,
      rewind: true,
      grabCursor: true,
      watchOverflow: true,
      observer: true,
      observeParents: true,
      observeSlideChildren: true,
      resizeObserver: true,
      updateOnWindowResize: true,
      autoplay: prefersReducedMotion
        ? false
        : {
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          },
      ...options,
      pagination: paginationEl
        ? {
            el: paginationEl,
            clickable: true,
          }
        : false,
    });

    // Re-sync layout & autoplay when a responsive container toggles from display:none to visible
    if ("ResizeObserver" in window) {
      let wasHidden = el.offsetWidth === 0;
      const ro = new ResizeObserver(() => {
        const isVisible = el.offsetWidth > 0;
        if (isVisible && wasHidden) {
          instance.update();
          instance.pagination?.render();
          instance.pagination?.update();
          if (!prefersReducedMotion && instance.autoplay) {
            instance.autoplay.start();
          }
        }
        wasHidden = !isVisible;
      });
      ro.observe(el);
    }

    created.push(instance);
    swiperInstances.push(instance);
  });

  return created;
}

initSwiper(".newsSwiper", {
  slidesPerView: 1.12,
  spaceBetween: 16,
  breakpoints: {
    640: { slidesPerView: 1.6, spaceBetween: 20 },
    768: { slidesPerView: 2.1, spaceBetween: 24 },
  },
});

initSwiper(".watchSwiper", {
  slidesPerView: 1.12,
  spaceBetween: 16,
  breakpoints: {
    640: { slidesPerView: 1.6, spaceBetween: 20 },
    768: { slidesPerView: 2.1, spaceBetween: 24 },
  },
});

initSwiper(".storySwiper", {
  slidesPerView: 1.12,
  spaceBetween: 16,
  breakpoints: {
    640: { slidesPerView: 1.6, spaceBetween: 20 },
  },
});

initSwiper(".categorySwiper", {
  slidesPerView: 1.12,
  spaceBetween: 16,
  breakpoints: {
    640: { slidesPerView: 1.6, spaceBetween: 20 },
    768: { slidesPerView: 2.2, spaceBetween: 24 },
  },
});

// =========================================================
// 2. Mobile Navigation Drawer & Sticky Header
// =========================================================
const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const mobileMenu = document.getElementById("mobileMenu");
const menuBackdrop = document.getElementById("menuBackdrop");

function openMobileMenu() {
  if (!mobileMenu) return;
  mobileMenu.classList.remove("translate-x-full");
  mobileMenu.setAttribute("aria-hidden", "false");
  menuBtn?.setAttribute("aria-expanded", "true");
  menuBackdrop?.classList.remove("opacity-0", "pointer-events-none");
  document.body.classList.add("overflow-hidden");
}

function closeMobileMenu() {
  if (!mobileMenu) return;
  mobileMenu.classList.add("translate-x-full");
  mobileMenu.setAttribute("aria-hidden", "true");
  menuBtn?.setAttribute("aria-expanded", "false");
  menuBackdrop?.classList.add("opacity-0", "pointer-events-none");
  document.body.classList.remove("overflow-hidden");
}

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", openMobileMenu);
}

if (closeBtn && mobileMenu) {
  closeBtn.addEventListener("click", closeMobileMenu);
}

if (menuBackdrop) {
  menuBackdrop.addEventListener("click", closeMobileMenu);
}

document.querySelectorAll("#mobileMenu a").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    mobileMenu &&
    !mobileMenu.classList.contains("translate-x-full")
  ) {
    closeMobileMenu();
    menuBtn?.focus();
  }
});

const siteHeader = document.getElementById("siteHeader");
const scrollProgress = document.getElementById("scrollProgress");

function updateScrollUI() {
  const scrollY = window.scrollY;
  if (siteHeader) {
    siteHeader.classList.toggle("is-scrolled", scrollY > 24);
  }
  if (scrollProgress) {
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0;
    scrollProgress.style.transform = `scaleX(${progress})`;
  }
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

// =========================================================
// 3. Scroll-Reveal Animations & Number Count-Up
// =========================================================
const revealElements = document.querySelectorAll(
  ".fade-up, .fade-right, .fade-in"
);

if (revealElements.length > 0) {
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => {
      el.classList.remove("reveal-hidden");
      el.classList.add("reveal-visible");
    });
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = el.dataset.delay;
          if (delay) {
            el.style.transitionDelay = `${delay}ms`;
          }
          el.classList.remove("reveal-hidden");
          el.classList.add("reveal-visible");
          revealObserver.unobserve(el);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach((el) => {
      el.classList.add("reveal-hidden");
      revealObserver.observe(el);
    });
  }
}

const counterElements = document.querySelectorAll("[data-count]");
if (counterElements.length > 0) {
  const formatNumber = (val, decimals) =>
    val.toLocaleString("ja-JP", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    counterElements.forEach((el) => {
      const target = Number(el.dataset.count || 0);
      const decimals = Number(el.dataset.decimals || 0);
      el.textContent = formatNumber(target, decimals);
    });
  } else {
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.count || 0);
          const decimals = Number(el.dataset.decimals || 0);
          const duration = 900;
          const start = performance.now();

          function tick(now) {
            const elapsed = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - elapsed, 3);
            el.textContent = formatNumber(target * eased, decimals);
            if (elapsed < 1) {
              requestAnimationFrame(tick);
            } else {
              el.textContent = formatNumber(target, decimals);
            }
          }

          requestAnimationFrame(tick);
          countObserver.unobserve(el);
        });
      },
      { threshold: 0.35 }
    );

    counterElements.forEach((el) => countObserver.observe(el));
  }
}

// =========================================================
// 4. Interactive FAQ Accordions (index.html & gold.html)
// =========================================================
document.querySelectorAll(".faq-item").forEach((item) => {
  const trigger = item.querySelector(".faq-trigger");
  if (!trigger) return;

  trigger.addEventListener("click", () => {
    const isOpen = item.getAttribute("data-open") === "true";
    const nextOpen = !isOpen;
    item.setAttribute("data-open", String(nextOpen));
    trigger.setAttribute("aria-expanded", String(nextOpen));
  });
});

// =========================================================
// 5. Achievements Page UI Filter / Sort / Pagination
// =========================================================
const achieveGrid = document.getElementById("achieveGrid");
if (achieveGrid) {
  const filterButtons = document.querySelectorAll("[data-filter]");
  const sortSelect = document.getElementById("achieveSort");
  const countLabel = document.getElementById("achieveCount");
  const emptyState = document.getElementById("achieveEmpty");
  const pageButtons = document.querySelectorAll("#achievePagination [data-page]");
  const cards = Array.from(achieveGrid.querySelectorAll("[data-category]"));

  let activeFilter = "all";
  let activeSort = "newest";
  let activePage = 1;
  const pageSize = 6;

  function renderAchievements() {
    const filtered = cards.filter(
      (card) =>
        activeFilter === "all" || card.dataset.category === activeFilter
    );

    const sorted = [...filtered].sort((a, b) => {
      const priceA = Number(a.dataset.price || 0);
      const priceB = Number(b.dataset.price || 0);
      const dateA = Number(a.dataset.date || 0);
      const dateB = Number(b.dataset.date || 0);
      const orderA = Number(a.dataset.order || 0);
      const orderB = Number(b.dataset.order || 0);

      if (activeSort === "price-desc") return priceB - priceA;
      if (activeSort === "price-asc") return priceA - priceB;
      if (activeSort === "popular") return orderA - orderB;
      return dateB - dateA || orderA - orderB;
    });

    const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
    if (activePage > totalPages) activePage = 1;

    const startIdx = (activePage - 1) * pageSize;
    const visibleSet = new Set(sorted.slice(startIdx, startIdx + pageSize));

    sorted.forEach((card) => {
      achieveGrid.appendChild(card);
    });

    cards.forEach((card) => {
      card.classList.toggle("hidden", !visibleSet.has(card));
    });

    if (emptyState) {
      emptyState.classList.toggle("hidden", sorted.length > 0);
    }

    if (countLabel) {
      countLabel.textContent = `${sorted.length}件の実績を表示中`;
    }

    pageButtons.forEach((btn) => {
      const pageNum = Number(btn.dataset.page);
      const isDisabled = pageNum > totalPages;
      const isActive = pageNum === activePage;

      btn.disabled = isDisabled;
      btn.setAttribute("aria-current", isActive ? "page" : "false");
      btn.classList.toggle("bg-bprimary", isActive);
      btn.classList.toggle("text-wtext", isActive);
      btn.classList.toggle("border-bprimary", isActive);
      btn.classList.toggle("bg-wtext", !isActive);
      btn.classList.toggle("text-bprimary", !isActive);
      btn.classList.toggle("border-border", !isActive);
      btn.classList.toggle("opacity-40", isDisabled);
      btn.classList.toggle("cursor-not-allowed", isDisabled);
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter || "all";
      activePage = 1;

      filterButtons.forEach((b) => {
        const selected = b === btn;
        b.setAttribute("aria-pressed", String(selected));
        b.classList.toggle("bg-bprimary", selected);
        b.classList.toggle("text-wtext", selected);
        b.classList.toggle("border-bprimary", selected);
        b.classList.toggle("bg-wtext", !selected);
        b.classList.toggle("text-bprimary", !selected);
        b.classList.toggle("border-border", !selected);
      });

      renderAchievements();
    });
  });

  if (sortSelect) {
    sortSelect.addEventListener("change", (event) => {
      activeSort = event.target.value;
      activePage = 1;
      renderAchievements();
    });
  }

  pageButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      activePage = Number(btn.dataset.page || 1);
      renderAchievements();
      achieveGrid.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    });
  });

  renderAchievements();
}

// =========================================================
// 6. Contact Form Validation & Feedback UI (contact.html)
// =========================================================
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  const statusBanner = document.getElementById("formStatus");
  const itemChips = contactForm.querySelectorAll("[data-item-chip]");
  const selectedItemsInput = document.getElementById("selectedItems");

  if (itemChips.length > 0 && selectedItemsInput) {
    itemChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const pressed = chip.getAttribute("aria-pressed") === "true";
        const nextPressed = !pressed;
        chip.setAttribute("aria-pressed", String(nextPressed));
        chip.classList.toggle("bg-bprimary", nextPressed);
        chip.classList.toggle("text-wtext", nextPressed);
        chip.classList.toggle("border-bprimary", nextPressed);
        chip.classList.toggle("bg-wsecondary", !nextPressed);
        chip.classList.toggle("text-ink", !nextPressed);
        chip.classList.toggle("border-border", !nextPressed);

        const activeValues = Array.from(itemChips)
          .filter((c) => c.getAttribute("aria-pressed") === "true")
          .map((c) => c.dataset.itemChip);
        selectedItemsInput.value = activeValues.join(", ");
      });
    });
  }

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const isValid = contactForm.reportValidity();
    if (!isValid || !statusBanner) return;

    statusBanner.classList.remove("hidden");
    statusBanner.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "nearest",
    });
  });
}
