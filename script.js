const navbar = document.querySelector(".navbar");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".nav-links a[href^='#']");
const revealElements = document.querySelectorAll(".reveal");
const statNumbers = document.querySelectorAll("[data-count]");
const sections = document.querySelectorAll("main section[id]");
const skillsTrack = document.querySelector(".skills-track");
const skillsGroup = document.querySelector(".skills-group");
const contactEmailButton = document.querySelector(".contact-email");
let skillsMarqueeFrame = 0;

if (navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navbar.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
    rootMargin: "0px 0px -8% 0px"
  }
);

revealElements.forEach((element) => revealObserver.observe(element));

const countUp = (element) => {
  const target = Number(element.dataset.count || 0);
  const duration = 1400;
  const start = performance.now();

  const step = (time) => {
    const progress = Math.min((time - start) / duration, 1);
    element.textContent = Math.floor(progress * target);
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      element.textContent = String(target);
    }
  };

  requestAnimationFrame(step);
};

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.65 }
);

statNumbers.forEach((item) => statsObserver.observe(item));

const setActiveLink = () => {
  let currentId = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 140;
    if (window.scrollY >= sectionTop) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${currentId}`);
  });
};

window.addEventListener("scroll", setActiveLink, { passive: true });
window.addEventListener("load", setActiveLink);

window.addEventListener("load", () => {
  revealElements.forEach((element, index) => {
    if (index < 2) {
      requestAnimationFrame(() => {
        element.classList.add("is-visible");
      });
    }
  });
});

const startSkillsMarquee = () => {
  if (!skillsTrack || !skillsGroup) {
    return;
  }

  if (skillsMarqueeFrame) {
    window.cancelAnimationFrame(skillsMarqueeFrame);
  }

  let offset = -skillsGroup.offsetWidth;
  let lastTime = 0;
  const speed = 0.06;

  const animate = (time) => {
    if (!lastTime) {
      lastTime = time;
    }

    const delta = time - lastTime;
    lastTime = time;
    offset += delta * speed;

    if (offset >= 0) {
      offset = -skillsGroup.offsetWidth;
    }

    skillsTrack.style.transform = `translate3d(${offset}px, 0, 0)`;
    skillsMarqueeFrame = window.requestAnimationFrame(animate);
  };

  skillsTrack.style.transform = `translate3d(${offset}px, 0, 0)`;
  skillsMarqueeFrame = window.requestAnimationFrame(animate);
};

window.addEventListener("load", startSkillsMarquee);
window.addEventListener("resize", startSkillsMarquee);

if (contactEmailButton) {
  contactEmailButton.addEventListener("click", async (event) => {
    const email = contactEmailButton.dataset.email;

    window.setTimeout(async () => {
      if (!email || !navigator.clipboard?.writeText) {
        return;
      }

      try {
        await navigator.clipboard.writeText(email);
        const originalText = contactEmailButton.textContent;
        contactEmailButton.textContent = "Email Copied";
        contactEmailButton.classList.add("is-copied");

        window.setTimeout(() => {
          contactEmailButton.textContent = originalText;
          contactEmailButton.classList.remove("is-copied");
        }, 1800);
      } catch (_error) {
        // Keep the mailto behavior if clipboard access is unavailable.
      }
    }, 250);

    if (window.location.protocol === "file:") {
      event.preventDefault();

      if (!email) {
        return;
      }

      try {
        await navigator.clipboard.writeText(email);
        const originalText = contactEmailButton.textContent;
        contactEmailButton.textContent = "Email Copied";
        contactEmailButton.classList.add("is-copied");

        window.setTimeout(() => {
          contactEmailButton.textContent = originalText;
          contactEmailButton.classList.remove("is-copied");
        }, 1800);
      } catch (_error) {
        contactEmailButton.textContent = email;
      }
    }
  });
}
