/**
 * Portfolio interactions:
 * 1. Mobile navigation drawer toggle
 * 2. Gentle scroll-reveal transitions
 * 3. Active navigation link highlight on scroll
 * 4. Interactive Nyanko-Sensei Companion Easter Egg (English quotes)
 * 5. Dynamic footer year
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile navigation menu
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.getElementById("primary-menu");
  const navLinks = document.querySelectorAll(".nav-links a");

  const closeMenu = () => {
    if (!navToggle || !navMenu) return;
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  // 2. Subtle scroll-reveal animations (progressive enhancement)
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js-enabled");

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -24px 0px",
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  // 3. Highlight active navigation link based on scroll position
  const sections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("active", matches);
          });
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  // 4. Interactive Nyanko-Sensei Companion Easter Egg (English quotes)
  const nyankoBtn = document.getElementById("nyanko-btn");
  const nyankoBubble = document.getElementById("nyanko-bubble");
  const nyankoQuote = document.getElementById("nyanko-quote");

  const nyankoWisdom = [
    "“Like returning a name to the wind, write each line of code with care.”",
    "“Hey Aniruddha, after some tea and snacks, it's time to continue studying!”",
    "“Some things can only be seen if you truly look for them with patience.”",
    "“Precious encounters and solutions often arrive quite quietly.”",
    "“Nature's biological logic and computation are linked by a quiet beauty.”",
    "“It is nap time on the warm porch... do not disturb, human.”",
    "“No matter how small a step feels, it connects you to tomorrow.”"
  ];

  let currentQuoteIndex = 0;

  if (nyankoBtn && nyankoBubble && nyankoQuote) {
    nyankoBtn.addEventListener("click", () => {
      // Toggle bubble visibility on mobile / click
      nyankoBubble.classList.toggle("is-open");

      // Advance to next quote
      currentQuoteIndex = (currentQuoteIndex + 1) % nyankoWisdom.length;
      const nextWisdom = nyankoWisdom[currentQuoteIndex];

      // Subtle bounce animation on click
      nyankoBtn.style.transform = "scale(0.92) rotate(-8deg)";
      setTimeout(() => {
        nyankoBtn.style.transform = "";
      }, 160);

      nyankoQuote.textContent = nextWisdom;
    });

    // Advance quote if bubble itself is clicked
    nyankoBubble.addEventListener("click", () => {
      currentQuoteIndex = (currentQuoteIndex + 1) % nyankoWisdom.length;
      nyankoQuote.textContent = nyankoWisdom[currentQuoteIndex];
    });
  }

  // 5. Dynamic footer year
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});