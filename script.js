/**
 * Portfolio interactions:
 * 1. Mobile navigation drawer toggle
 * 2. Gentle scroll-reveal transitions
 * 3. Active navigation link highlight on scroll
 * 4. Interactive Nyanko-Sensei Companion Easter Egg (English quotes)
 * 5. S&AI Open Source 10 Tasks Modal Popup
 * 6. Gentle Bell / Wind Chime Sound Effect on tap
 * 7. Dynamic footer year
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

  // 4. Gentle Bell / Wind Chime Sound Effect (Web Audio API)
  let audioCtx = null;

  const playBellSound = () => {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;

      if (!audioCtx) {
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }

      const now = audioCtx.currentTime;
      const partials = [
        { freq: 1174.66, gain: 0.14, decay: 1.3 }, // D6 fundamental chime
        { freq: 2349.32, gain: 0.06, decay: 0.9 }, // Octave harmonic
        { freq: 3520.0, gain: 0.03, decay: 0.55 }, // Shimmer overtone
      ];

      partials.forEach(({ freq, gain, decay }) => {
        const osc = audioCtx.createOscillator();
        const env = audioCtx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);

        env.gain.setValueAtTime(0.001, now);
        env.gain.exponentialRampToValueAtTime(gain, now + 0.015);
        env.gain.exponentialRampToValueAtTime(0.0001, now + decay);

        osc.connect(env);
        env.connect(audioCtx.destination);

        osc.start(now);
        osc.stop(now + decay + 0.05);
      });
    } catch {
      // Ignore audio errors if blocked by browser autoplay policy
    }
  };

  // Attach bell chime to interactive buttons, links, cards, and .play-bell elements
  const bellTargets = document.querySelectorAll(
    ".play-bell, .btn, .nav-links a, .contact-card, .nyanko-btn"
  );
  bellTargets.forEach((el) => {
    el.addEventListener("click", playBellSound);
  });

  // 5. Interactive Nyanko-Sensei Companion Easter Egg (English quotes)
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
    "“No matter how small a step feels, it connects you to tomorrow.”",
  ];

  let currentQuoteIndex = 0;

  if (nyankoBtn && nyankoBubble && nyankoQuote) {
    nyankoBtn.addEventListener("click", () => {
      nyankoBubble.classList.toggle("is-open");

      currentQuoteIndex = (currentQuoteIndex + 1) % nyankoWisdom.length;
      const nextWisdom = nyankoWisdom[currentQuoteIndex];

      nyankoBtn.style.transform = "scale(0.92) rotate(-8deg)";
      setTimeout(() => {
        nyankoBtn.style.transform = "";
      }, 160);

      nyankoQuote.textContent = nextWisdom;
    });

    nyankoBubble.addEventListener("click", () => {
      playBellSound();
      currentQuoteIndex = (currentQuoteIndex + 1) % nyankoWisdom.length;
      nyankoQuote.textContent = nyankoWisdom[currentQuoteIndex];
    });
  }

  // 6. S&AI Open Source 10 Tasks Modal Popup
  const ossModal = document.getElementById("oss-modal");
  const openOssModalBtn = document.getElementById("open-oss-modal");
  const closeOssModalBtn = document.getElementById("close-oss-modal");

  const openModal = () => {
    if (!ossModal) return;
    ossModal.classList.add("is-open");
    ossModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (closeOssModalBtn) {
      closeOssModalBtn.focus();
    }
  };

  const closeModal = () => {
    if (!ossModal || !ossModal.classList.contains("is-open")) return;
    ossModal.classList.remove("is-open");
    ossModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (openOssModalBtn) {
      openOssModalBtn.focus();
    }
  };

  if (ossModal && openOssModalBtn && closeOssModalBtn) {
    openOssModalBtn.addEventListener("click", openModal);
    closeOssModalBtn.addEventListener("click", closeModal);

    ossModal.addEventListener("click", (event) => {
      if (event.target === ossModal) {
        playBellSound();
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && ossModal.classList.contains("is-open")) {
        playBellSound();
        closeModal();
      }
    });
  }

  // 7. Dynamic footer year
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
