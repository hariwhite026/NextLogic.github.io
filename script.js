/* =========================================
   NEXTLOGIC — script.js
   ========================================= */

"use strict";

/* ─── Navbar scroll behaviour ─── */
const navbar = document.getElementById("navbar");
const navLinks = document.getElementById("navLinks");
const hamburger = document.getElementById("hamburger");

window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
  updateActiveLink();
  toggleBackTop();
});

/* ─── Mobile hamburger ─── */
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navLinks.classList.toggle("open");
});

// Close menu on link click
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
  });
});

/* ─── Active nav link on scroll ─── */
const sections = document.querySelectorAll("section[id]");
const allNavLinks = document.querySelectorAll(".nav-link");

function updateActiveLink() {
  let current = "";
  const scrollY = window.scrollY + 120;

  sections.forEach(section => {
    if (scrollY >= section.offsetTop) {
      current = section.getAttribute("id");
    }
  });

  allNavLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

/* ─── Smooth scroll for anchor links ─── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

/* ─── Back to top ─── */
const backTop = document.getElementById("backTop");

function toggleBackTop() {
  if (window.scrollY > 400) {
    backTop.classList.add("show");
  } else {
    backTop.classList.remove("show");
  }
}

backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ─── Intersection Observer: animate on scroll ─── */
function observeElements(selector, activeClass = "visible") {
  const items = document.querySelectorAll(selector);
  if (!items.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || 0;
          setTimeout(() => {
            entry.target.classList.add(activeClass);
          }, parseInt(delay));
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach(item => observer.observe(item));
}

observeElements(".service-card");
observeElements(".intern-card");
observeElements(".why-card");

/* ─── Counter animation ─── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1600;
  const start = performance.now();

  function update(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll(".stat-num").forEach(el => counterObserver.observe(el));

/* ─── Contact form submit ─── */
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector("button[type='submit']");
  const success = document.getElementById("formSuccess");

  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending…';

  setTimeout(() => {
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Sent!';
    success.classList.add("show");
    e.target.reset();

    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
      success.classList.remove("show");
    }, 4000);
  }, 1200);
}

/* ─── About section card tilt on hover ─── */
document.querySelectorAll(".acard").forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "scale(1.08)";
    card.style.zIndex = "10";
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
    card.style.zIndex = "";
  });
});

/* ─── Service card ripple effect ─── */
document.querySelectorAll(".service-card, .intern-card, .why-card").forEach(card => {
  card.addEventListener("click", function (e) {
    const ripple = document.createElement("span");
    const rect = card.getBoundingClientRect();
    ripple.style.cssText = `
      position:absolute;
      width:60px; height:60px; border-radius:50%;
      background:rgba(108,99,255,0.18);
      top:${e.clientY - rect.top - 30}px;
      left:${e.clientX - rect.left - 30}px;
      transform:scale(0); pointer-events:none;
      animation: rippleAnim 0.55s ease-out forwards;
    `;
    card.appendChild(ripple);
    ripple.addEventListener("animationend", () => ripple.remove());
  });
});

// Inject ripple keyframes
const rippleStyle = document.createElement("style");
rippleStyle.textContent = `
  @keyframes rippleAnim {
    to { transform: scale(5); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);

/* ─── Sticky internship badge glow pulse ─── */
const internSection = document.querySelector(".internship");
if (internSection) {
  const internObserver = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        internSection.style.setProperty("--pulse", "1");
      }
    },
    { threshold: 0.1 }
  );
  internObserver.observe(internSection);
}

/* ─── Init ─── */
updateActiveLink();
toggleBackTop();
