/* ==========================================================
   SCRIPT.JS — DELVIETO ARDI SUSANTO PORTFOLIO
   Smooth Interaction • Slider • Reveal • Mobile Nav
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------------------------------------------
     AUTO YEAR FOOTER
  --------------------------------------------- */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();


  /* ---------------------------------------------
     SCROLL REVEAL
  --------------------------------------------- */
  const reveals = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    reveals.forEach(el => revealObserver.observe(el));
  } else {
    reveals.forEach(el => el.classList.add("visible"));
  }


  /* ---------------------------------------------
     PROJECT SLIDER LOGIC
  --------------------------------------------- */
  const slider = document.querySelector(".project-slider");
  const btnLeft = document.querySelector(".slider-arrow.left");
  const btnRight = document.querySelector(".slider-arrow.right");

  if (slider) {

    const cardWidth = () => {
      const card = slider.querySelector(".project-card");
      return card ? card.getBoundingClientRect().width + 20 : 300;
    };

    // Arrow left
    if (btnLeft) {
      btnLeft.addEventListener("click", () => {
        slider.scrollBy({ left: -cardWidth(), behavior: "smooth" });
      });
    }

    // Arrow right
    if (btnRight) {
      btnRight.addEventListener("click", () => {
        slider.scrollBy({ left: cardWidth(), behavior: "smooth" });
      });
    }

    /* ---------------------------------------------
       DRAG-TO-SCROLL (DESKTOP)
    --------------------------------------------- */
    let isDragging = false;
    let startX;
    let scrollStart;

    slider.addEventListener("mousedown", (e) => {
      isDragging = true;
      slider.classList.add("dragging");
      startX = e.pageX - slider.offsetLeft;
      scrollStart = slider.scrollLeft;
    });

    slider.addEventListener("mouseup", () => {
      isDragging = false;
      slider.classList.remove("dragging");
    });

    slider.addEventListener("mouseleave", () => {
      isDragging = false;
      slider.classList.remove("dragging");
    });

    slider.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 1.3;
      slider.scrollLeft = scrollStart - walk;
    });

    /* ---------------------------------------------
       TOUCH SMOOTHNESS (MOBILE)
    --------------------------------------------- */
    slider.addEventListener("touchstart", () => {
      slider.classList.add("touching");
    });

    slider.addEventListener("touchend", () => {
      setTimeout(() => slider.classList.remove("touching"), 120);
    });
  }


  /* ---------------------------------------------
     MOBILE NAV TOGGLE
  --------------------------------------------- */
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
      navToggle.classList.toggle("active");
    });
  }


  /* ---------------------------------------------
     SMOOTH ANCHOR SCROLL
  --------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", (e) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
        if (navLinks.classList.contains("open")) {
          navLinks.classList.remove("open");
        }
      }
    });
  });

});