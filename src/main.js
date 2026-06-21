import "./style.css";

import Swiper from "swiper";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

new Swiper(".newsSwiper", {
  modules: [Pagination, Autoplay],

  slidesPerView: 1.1,
  spaceBetween: 16,
  speed: 800, // animation speed

  autoplay: {
    delay: 2500, // 2.5 seconds
    disableOnInteraction: false, // continues after user swipes
    pauseOnMouseEnter: false,
  },

  loop: true,

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});

new Swiper(".watchSwiper", {
  modules: [Pagination, Autoplay],

  slidesPerView: 1.1,
  spaceBetween: 16,

  loop: true,

  speed: 800,

  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },

  pagination: {
    el: ".watchSwiper .swiper-pagination",
    clickable: true,
  },
});

new Swiper(".storySwiper", {
  modules: [Pagination, Autoplay],

  slidesPerView: 1.1,
  spaceBetween: 16,
  loop: true,
  speed: 800,

  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },

  pagination: {
    el: ".storySwiper .swiper-pagination",
    clickable: true,
  },
});

new Swiper(".categorySwiper", {
  modules: [Pagination, Autoplay],

  slidesPerView: 1.,
  spaceBetween: 16,
  loop: true,
  speed: 800,

  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
    pauseOnMouseEnter: false,
  },

  pagination: {
    el: ".categorySwiper .swiper-pagination",
    clickable: true,
  },

  breakpoints: {
    640: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 1,
    },
  },
});

const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.remove("translate-x-full");
});

closeBtn.addEventListener("click", () => {
  mobileMenu.classList.add("translate-x-full");
});

document.querySelectorAll("#mobileMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("translate-x-full");
  });
});
