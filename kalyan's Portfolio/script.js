// Theme Toggle Functionality
const themeToggle = document.getElementById("theme-toggle");
const html = document.documentElement;

// Check for saved theme preference or use system preference
const savedTheme = localStorage.getItem("theme");
const systemPrefersDark = window.matchMedia(
  "(prefers-color-scheme: dark)"
).matches;

if (savedTheme) {
  html.setAttribute("data-theme", savedTheme);
} else if (systemPrefersDark) {
  html.setAttribute("data-theme", "dark");
}

// Theme toggle click handler
themeToggle.addEventListener("click", () => {
  const currentTheme = html.getAttribute("data-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";

  html.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);

  // Update particles color based on theme
  if (window.pJSDom && window.pJSDom[0]) {
    const particles = window.pJSDom[0].pJS;
    particles.particles.color.value =
      newTheme === "dark" ? "#f3f4f6" : "#2563eb";
    particles.particles.line_linked.color =
      newTheme === "dark" ? "#f3f4f6" : "#2563eb";
    particles.fn.particlesRefresh();
  }
});

// Initialize Particles.js with theme-aware colors
const particlesConfig = {
  particles: {
    number: {
      value: 80,
      density: {
        enable: true,
        value_area: 800,
      },
    },
    color: {
      value: html.getAttribute("data-theme") === "dark" ? "#f3f4f6" : "#2563eb",
    },
    shape: {
      type: "circle",
    },
    opacity: {
      value: 0.5,
      random: false,
    },
    size: {
      value: 3,
      random: true,
    },
    line_linked: {
      enable: true,
      distance: 150,
      color: html.getAttribute("data-theme") === "dark" ? "#f3f4f6" : "#2563eb",
      opacity: 0.4,
      width: 1,
    },
    move: {
      enable: true,
      speed: 2,
      direction: "none",
      random: false,
      straight: false,
      out_mode: "out",
      bounce: false,
    },
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: {
        enable: true,
        mode: "grab",
      },
      onclick: {
        enable: true,
        mode: "push",
      },
      resize: true,
    },
    modes: {
      grab: {
        distance: 140,
        line_linked: {
          opacity: 1,
        },
      },
      push: {
        particles_nb: 4,
      },
    },
  },
  retina_detect: true,
};

// Initialize particles with the config
particlesJS("particles-js", particlesConfig);

// Initialize Typed.js
const typed = new Typed("#typed-text", {
  strings: [
    "Software Engineer",
    "Full‑Stack Developer",
    "Data Engineer",
    "Data Analyst",
    "Problem Solver",
  ],
  typeSpeed: 50,
  backSpeed: 30,
  backDelay: 2000,
  startDelay: 800,
  loop: true,
  showCursor: true,
  cursorChar: "|",
});

// Mobile Navigation Toggle
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
    navLinks.classList.remove("active");
  }
});

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Smooth scrolling for all anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Navbar background change on scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.style.background = "var(--background)";
    navbar.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
  } else {
    navbar.style.background = "transparent";
    navbar.style.boxShadow = "none";
  }
});

// Contact Form Handling
const contactForm = document.querySelector(".contact-form");
const submitButton = contactForm.querySelector('button[type="submit"]');

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Disable submit button and show loading state
  submitButton.disabled = true;
  submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

  try {
    const formData = new FormData(contactForm);
    const response = await fetch(contactForm.action, {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      // Show success message
      showNotification(
        "Message sent successfully! I will get back to you soon.",
        "success"
      );
      contactForm.reset();
    } else {
      // Show error message
      showNotification(
        "Oops! There was a problem sending your message. Please try again.",
        "error"
      );
    }
  } catch (error) {
    // Show error message
    showNotification(
      "Oops! There was a problem sending your message. Please try again.",
      "error"
    );
  } finally {
    // Re-enable submit button
    submitButton.disabled = false;
    submitButton.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
  }
});

// Notification function
function showNotification(message, type) {
  const notification = document.createElement("div");
  notification.className = `notification ${type}`;
  notification.innerHTML = `
        <i class="fas ${
          type === "success" ? "fa-check-circle" : "fa-exclamation-circle"
        }"></i>
        <span>${message}</span>
    `;

  document.body.appendChild(notification);

  // Add styles for the notification
  notification.style.position = "fixed";
  notification.style.top = "20px";
  notification.style.right = "20px";
  notification.style.padding = "15px 25px";
  notification.style.borderRadius = "5px";
  notification.style.color = "white";
  notification.style.display = "flex";
  notification.style.alignItems = "center";
  notification.style.gap = "10px";
  notification.style.zIndex = "1000";
  notification.style.animation = "slideIn 0.5s ease forwards";

  if (type === "success") {
    notification.style.backgroundColor = "#10B981";
  } else {
    notification.style.backgroundColor = "#EF4444";
  }

  // Remove notification after 5 seconds
  setTimeout(() => {
    notification.style.animation = "slideOut 0.5s ease forwards";
    setTimeout(() => {
      notification.remove();
    }, 500);
  }, 5000);
}

// Add keyframe animations for notifications
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Intersection Observer for fade-in animations
const observerOptions = {
  root: null,
  rootMargin: "0px",
  threshold: 0.1,
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Apply fade-in animation to sections
document.querySelectorAll("section").forEach((section) => {
  section.style.opacity = "0";
  section.style.transform = "translateY(20px)";
  section.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(section);
});

// Certificate Lightbox
(function initCertificateLightbox() {
  const certificateImages = Array.from(
    document.querySelectorAll('.certificate-image img')
  );
  if (certificateImages.length === 0) return;

  // Create overlay DOM
  const overlay = document.createElement('div');
  overlay.className = 'lightbox-overlay';
  overlay.innerHTML = `
    <div class="lightbox-content">
      <button class="lightbox-close" aria-label="Close">
        <i class="fas fa-times"></i>
      </button>
      <button class="lightbox-prev" aria-label="Previous">
        <i class="fas fa-chevron-left"></i>
      </button>
      <div class="lightbox-image-container">
        <img class="lightbox-image" alt="Certificate" />
        <div class="lightbox-caption"></div>
        <div class="lightbox-zoom-controls">
          <button class="zoom-in" aria-label="Zoom in"><i class="fas fa-search-plus"></i></button>
          <button class="zoom-out" aria-label="Zoom out"><i class="fas fa-search-minus"></i></button>
          <button class="zoom-reset" aria-label="Reset zoom"><i class="fas fa-compress-arrows-alt"></i></button>
        </div>
      </div>
      <button class="lightbox-next" aria-label="Next">
        <i class="fas fa-chevron-right"></i>
      </button>
    </div>
  `;
  document.body.appendChild(overlay);

  const imgEl = overlay.querySelector('.lightbox-image');
  const captionEl = overlay.querySelector('.lightbox-caption');
  const closeBtn = overlay.querySelector('.lightbox-close');
  const prevBtn = overlay.querySelector('.lightbox-prev');
  const nextBtn = overlay.querySelector('.lightbox-next');
  const zoomInBtn = overlay.querySelector('.zoom-in');
  const zoomOutBtn = overlay.querySelector('.zoom-out');
  const zoomResetBtn = overlay.querySelector('.zoom-reset');

  let currentIndex = 0;
  let scale = 1;
  let translateX = 0;
  let translateY = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let lastTouchDistance = null;
  let doubleTapTimeout = null;

  function updateTransform() {
    imgEl.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
  }

  function openLightbox(index) {
    currentIndex = index;
    const src = certificateImages[currentIndex].getAttribute('src');
    const alt = certificateImages[currentIndex].getAttribute('alt') || '';
    imgEl.src = src;
    captionEl.textContent = alt;
    scale = 1;
    translateX = 0;
    translateY = 0;
    updateTransform();
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  function showPrev() {
    openLightbox((currentIndex - 1 + certificateImages.length) % certificateImages.length);
  }

  function showNext() {
    openLightbox((currentIndex + 1) % certificateImages.length);
  }

  // Image click bindings
  certificateImages.forEach((img, idx) => {
    img.addEventListener('click', () => openLightbox(idx));
  });

  // Controls
  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', showPrev);
  nextBtn.addEventListener('click', showNext);

  // Overlay close on background click
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeLightbox();
  });

  // Keyboard support
  document.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') showPrev();
    else if (e.key === 'ArrowRight') showNext();
  });

  // Zoom controls
  const ZOOM_STEP = 0.2;
  const MIN_ZOOM = 1;
  const MAX_ZOOM = 4;
  function zoomTo(newScale) {
    scale = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, newScale));
    updateTransform();
  }
  zoomInBtn.addEventListener('click', () => zoomTo(scale + ZOOM_STEP));
  zoomOutBtn.addEventListener('click', () => zoomTo(scale - ZOOM_STEP));
  zoomResetBtn.addEventListener('click', () => {
    scale = 1;
    translateX = 0;
    translateY = 0;
    updateTransform();
  });

  // Wheel zoom
  overlay.querySelector('.lightbox-image-container').addEventListener('wheel', (e) => {
    e.preventDefault();
    const delta = Math.sign(e.deltaY);
    zoomTo(scale - delta * ZOOM_STEP);
  }, { passive: false });

  // Drag to pan when zoomed
  function onPointerDown(e) {
    if (scale <= 1) return;
    isDragging = true;
    const point = e.touches ? e.touches[0] : e;
    dragStartX = point.clientX - translateX;
    dragStartY = point.clientY - translateY;
    imgEl.setPointerCapture?.(e.pointerId || 1);
  }
  function onPointerMove(e) {
    if (!isDragging) return;
    const point = e.touches ? e.touches[0] : e;
    translateX = point.clientX - dragStartX;
    translateY = point.clientY - dragStartY;
    updateTransform();
  }
  function onPointerUp() {
    isDragging = false;
  }

  imgEl.addEventListener('mousedown', onPointerDown);
  imgEl.addEventListener('mousemove', onPointerMove);
  imgEl.addEventListener('mouseup', onPointerUp);
  imgEl.addEventListener('mouseleave', onPointerUp);
  imgEl.addEventListener('touchstart', onPointerDown, { passive: false });
  imgEl.addEventListener('touchmove', onPointerMove, { passive: false });
  imgEl.addEventListener('touchend', onPointerUp);

  // Pinch-to-zoom on touch
  const container = overlay.querySelector('.lightbox-image-container');
  function getTouchDistance(touches) {
    const [a, b] = touches;
    const dx = a.clientX - b.clientX;
    const dy = a.clientY - b.clientY;
    return Math.hypot(dx, dy);
  }

  container.addEventListener('touchstart', (e) => {
    if (e.touches.length === 2) {
      lastTouchDistance = getTouchDistance(e.touches);
    }
  }, { passive: false });

  container.addEventListener('touchmove', (e) => {
    if (e.touches.length === 2) {
      e.preventDefault();
      const current = getTouchDistance(e.touches);
      if (lastTouchDistance != null) {
        const diff = current - lastTouchDistance;
        const step = diff / 200; // sensitivity
        zoomTo(scale + step);
      }
      lastTouchDistance = current;
    }
  }, { passive: false });

  container.addEventListener('touchend', (e) => {
    if (e.touches.length < 2) {
      lastTouchDistance = null;
    }
  });

  // Double-tap to zoom
  container.addEventListener('touchend', (e) => {
    if (e.touches.length > 0) return;
    if (doubleTapTimeout) {
      clearTimeout(doubleTapTimeout);
      doubleTapTimeout = null;
      // Toggle zoom on double tap
      if (scale === 1) zoomTo(2);
      else {
        scale = 1; translateX = 0; translateY = 0; updateTransform();
      }
    } else {
      doubleTapTimeout = setTimeout(() => {
        doubleTapTimeout = null;
      }, 250);
    }
  });

  // Swipe navigation on mobile
  let touchStartX = 0;
  overlay.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  });
  overlay.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    // Disable swipe navigation while zoomed in
    if (scale > 1) return;
    if (Math.abs(dx) > 50) {
      if (dx > 0) showPrev();
      else showNext();
    }
  });
})();
