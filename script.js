/**
 * CK Photography - Interactive Features
 * Premium Wedding Photography Website
 */

document.addEventListener("DOMContentLoaded", () => {
  // Initialize all modules
  initPreloader();
  initNavigation();
  initSmoothScroll();
  initGalleryFilters();
  initScrollAnimations();
  initBackToTop();
  initContactForm();
  initImageLoader();
});

/**
 * Preloader
 */
function initPreloader() {
  const preloader = document.getElementById("preloader");

  window.addEventListener("load", () => {
    setTimeout(() => {
      preloader.classList.add("hidden");
      document.body.classList.remove("no-scroll");
    }, 2000);
  });

  // Fallback in case images take too long
  setTimeout(() => {
    preloader.classList.add("hidden");
    document.body.classList.remove("no-scroll");
  }, 4000);
}

/**
 * Navigation
 */
function initNavigation() {
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");

  // Scroll effect
  let lastScroll = 0;

  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    lastScroll = currentScroll;
  });

  // Mobile menu toggle
  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("active");
    navLinks.classList.toggle("active");
    document.body.classList.toggle("no-scroll");
  });

  // Close menu on link click
  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      navToggle.classList.remove("active");
      navLinks.classList.remove("active");
      document.body.classList.remove("no-scroll");

      // Update active state
      navItems.forEach((link) => link.classList.remove("active"));
      item.classList.add("active");
    });
  });

  // Update active nav on scroll
  const sections = document.querySelectorAll("section[id]");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;

      if (
        window.pageYOffset >= sectionTop &&
        window.pageYOffset < sectionTop + sectionHeight
      ) {
        current = section.getAttribute("id");
      }
    });

    navItems.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
}

/**
 * Smooth Scrolling
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

/**
 * Gallery Filters
 */
function initGalleryFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Update active button
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;

      // Filter items with animation
      galleryItems.forEach((item, index) => {
        const category = item.dataset.category;

        if (filter === "all" || category === filter) {
          item.style.opacity = "0";
          item.style.transform = "scale(0.8)";

          setTimeout(() => {
            item.style.display = "block";
            requestAnimationFrame(() => {
              item.style.opacity = "1";
              item.style.transform = "scale(1)";
            });
          }, index * 50);
        } else {
          item.style.opacity = "0";
          item.style.transform = "scale(0.8)";

          setTimeout(() => {
            item.style.display = "none";
          }, 300);
        }
      });
    });
  });

  // Add transition styles
  galleryItems.forEach((item) => {
    item.style.transition = "opacity 0.3s ease, transform 0.3s ease";
  });
}

/**
 * Scroll Animations (Intersection Observer)
 */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll(
    ".service-card, .pricing-card, .deliverable-card, .about-content, .about-image, .gallery-item, .contact-info, .contact-form"
  );

  animatedElements.forEach((el) => {
    el.classList.add("fade-in");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }
  );

  animatedElements.forEach((el) => {
    observer.observe(el);
  });
}

/**
 * Back to Top Button
 */
function initBackToTop() {
  const backToTop = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 500) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

/**
 * Contact Form
 */
function initContactForm() {
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      // Get form data
      const formData = new FormData(form);
      const data = Object.fromEntries(formData);

      // Basic validation
      if (!data.name || !data.email || !data.phone || !data.message) {
        showNotification("Please fill in all required fields.", "error");
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        showNotification("Please enter a valid email address.", "error");
        return;
      }

      // Simulate form submission
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = "Sending...";
      submitBtn.disabled = true;

      setTimeout(() => {
        showNotification(
          "Thank you! Your message has been sent. We'll get back to you soon.",
          "success"
        );
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }, 1500);
    });
  }
}

/**
 * Show Notification
 */
function showNotification(message, type = "success") {
  // Remove existing notification
  const existing = document.querySelector(".notification");
  if (existing) existing.remove();

  // Create notification
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;

  // Styles
  Object.assign(notification.style, {
    position: "fixed",
    bottom: "20px",
    left: "50%",
    transform: "translateX(-50%) translateY(100px)",
    padding: "1rem 2rem",
    background: type === "success" ? "#22c55e" : "#ef4444",
    color: "white",
    borderRadius: "8px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    zIndex: "10000",
    transition: "transform 0.3s ease",
    fontSize: "0.9375rem",
  });

  const closeBtn = notification.querySelector(".notification-close");
  Object.assign(closeBtn.style, {
    background: "none",
    border: "none",
    color: "white",
    fontSize: "1.5rem",
    cursor: "pointer",
    lineHeight: "1",
  });

  document.body.appendChild(notification);

  // Animate in
  requestAnimationFrame(() => {
    notification.style.transform = "translateX(-50%) translateY(0)";
  });

  // Close button
  closeBtn.addEventListener("click", () => {
    notification.style.transform = "translateX(-50%) translateY(100px)";
    setTimeout(() => notification.remove(), 300);
  });

  // Auto remove
  setTimeout(() => {
    if (notification.parentElement) {
      notification.style.transform = "translateX(-50%) translateY(100px)";
      setTimeout(() => notification.remove(), 300);
    }
  }, 5000);
}

/**
 * Image Loader
 */
function initImageLoader() {
  const images = document.querySelectorAll("img");

  images.forEach((img) => {
    if (img.complete) {
      img.classList.add("loaded");
    } else {
      img.addEventListener("load", () => {
        img.classList.add("loaded");
      });

      img.addEventListener("error", () => {
        img.classList.add("loaded");
        // Optionally set a placeholder
      });
    }
  });
}

/**
 * Parallax Effect for Hero
 */
function initParallax() {
  const hero = document.querySelector(".hero");

  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.5;

    if (hero) {
      hero.style.backgroundPositionY = `${rate}px`;
    }
  });
}

// Initialize parallax
initParallax();

/**
 * Typing Effect (Optional - for hero tagline)
 */
function initTypingEffect(element, text, speed = 50) {
  let i = 0;
  element.textContent = "";

  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }

  type();
}

/**
 * Counter Animation
 */
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);

  function updateCounter() {
    start += increment;
    if (start < target) {
      element.textContent = Math.floor(start) + "+";
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target + "+";
    }
  }

  updateCounter();
}

// Initialize counter animation when stats are visible
const statNumbers = document.querySelectorAll(".stat-number");
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const text = entry.target.textContent;
        const number = parseInt(text.replace(/\D/g, ""));
        if (!isNaN(number)) {
          animateCounter(entry.target, number);
        }
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

statNumbers.forEach((stat) => statsObserver.observe(stat));

/**
 * Lightbox for Gallery (Simple Implementation)
 */
function initLightbox() {
  const galleryItems = document.querySelectorAll(".gallery-item");

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      if (!img) return;

      const lightbox = document.createElement("div");
      lightbox.className = "lightbox";
      lightbox.innerHTML = `
                <div class="lightbox-overlay"></div>
                <div class="lightbox-content">
                    <img src="${img.src}" alt="${img.alt}">
                    <button class="lightbox-close">&times;</button>
                </div>
            `;

      // Styles
      Object.assign(lightbox.style, {
        position: "fixed",
        inset: "0",
        zIndex: "10000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: "0",
        transition: "opacity 0.3s ease",
      });

      const overlay = lightbox.querySelector(".lightbox-overlay");
      Object.assign(overlay.style, {
        position: "absolute",
        inset: "0",
        background: "rgba(0,0,0,0.9)",
      });

      const content = lightbox.querySelector(".lightbox-content");
      Object.assign(content.style, {
        position: "relative",
        maxWidth: "90%",
        maxHeight: "90%",
      });

      const lightboxImg = lightbox.querySelector("img");
      Object.assign(lightboxImg.style, {
        maxWidth: "100%",
        maxHeight: "90vh",
        objectFit: "contain",
        borderRadius: "8px",
      });

      const closeBtn = lightbox.querySelector(".lightbox-close");
      Object.assign(closeBtn.style, {
        position: "absolute",
        top: "-40px",
        right: "0",
        background: "none",
        border: "none",
        color: "white",
        fontSize: "2rem",
        cursor: "pointer",
      });

      document.body.appendChild(lightbox);
      document.body.classList.add("no-scroll");

      requestAnimationFrame(() => {
        lightbox.style.opacity = "1";
      });

      const closeLightbox = () => {
        lightbox.style.opacity = "0";
        document.body.classList.remove("no-scroll");
        setTimeout(() => lightbox.remove(), 300);
      };

      closeBtn.addEventListener("click", closeLightbox);
      overlay.addEventListener("click", closeLightbox);

      document.addEventListener("keydown", function escHandler(e) {
        if (e.key === "Escape") {
          closeLightbox();
          document.removeEventListener("keydown", escHandler);
        }
      });
    });
  });
}

// Initialize lightbox
initLightbox();
