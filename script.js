

// Global variables
let particlesLoaded = false;
let skillsAnimated = false;

// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
  initializeApp();
});

// Initialize application
function initializeApp() {
  showLoadingScreen();
  initializeParticles();
  initializeNavigation();
  initializeThemeSystem();
  initializeAnimations();
  initializeSkills();
  initializeProjects();
  initializeProjectCarousel();
  initializeCertCarousel();
  initializeCertLightbox();
  initializeContactForm();
  initializeLightbox();
  initializeScrollEffects();
  }

// Loading Screen
function showLoadingScreen() {
  const loadingScreen = document.getElementById("loading-screen");
  const progressFill = document.querySelector(".progress-fill");
  const progressText = document.querySelector(".progress-text");

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 15;
    if (progress > 100) progress = 100;

    progressFill.style.width = Math.round(progress) + "%";
    progressText.textContent = Math.round(progress) + "%";

    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        loadingScreen.classList.add("hidden");
        document.body.style.overflow = "visible";
        initializeAOS();
      }, 500);
    }
  }, 100);
}

// Initialize AOS (Animate On Scroll)
function initializeAOS() {
  const AOS = window.AOS;
  if (AOS) {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
      offset: 100,
    });
  }
}

// Initialize Particles.js with Gold theme
function initializeParticles() {
  const particlesJS = window.particlesJS;
  if (particlesJS) {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const particleColor = isDark ? "#e6c35a" : "#d4af37";
    
    particlesJS("particles-js", {
      particles: {
        number: {
          value: window.innerWidth < 768 ? 40 : 100,
          density: { enable: true, value_area: 800 },
        },
        color: { value: particleColor },
        shape: {
          type: ["circle", "triangle", "polygon"],
          stroke: { width: 0, color: "#000000" },
          polygon: { nb_sides: 6 }
        },
        opacity: {
          value: 0.5,
          random: true,
          anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false },
        },
        size: {
          value: 4,
          random: true,
          anim: { enable: true, speed: 2, size_min: 0.1, sync: false },
        },
        line_linked: {
          enable: true,
          distance: 150,
          color: particleColor,
          opacity: 0.3,
          width: 1,
        },
        move: {
          enable: true,
          speed: 2,
          direction: "none",
          random: true,
          straight: false,
          out_mode: "out",
          bounce: false,
          attract: { enable: true, rotateX: 600, rotateY: 1200 },
        },
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: { enable: true, mode: "grab" },
          onclick: { enable: true, mode: "push" },
          resize: true,
        },
        modes: {
          grab: { distance: 200, line_linked: { opacity: 0.6 } },
          bubble: { distance: 400, size: 40, duration: 2, opacity: 8, speed: 3 },
          repulse: { distance: 200, duration: 0.4 },
          push: { particles_nb: 4 },
          remove: { particles_nb: 2 },
        },
      },
      retina_detect: true,
    });
    particlesLoaded = true;
  }
}

// Navigation functionality
function initializeNavigation() {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  const navItems = document.querySelectorAll(".nav-item");

  // Mobile menu toggle
  if (hamburger) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navLinks.classList.toggle("active");
    });
  }

  // Close mobile menu when clicking on nav items
  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      if (hamburger) hamburger.classList.remove("active");
      if (navLinks) navLinks.classList.remove("active");
    });
  });

  // Active navigation based on scroll
  const sections = document.querySelectorAll("section");

  window.addEventListener("scroll", () => {
    let current = "";
    const scrollPos = window.pageYOffset + 200;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });

    navItems.forEach((item) => {
      item.classList.remove("active");
      if (item.getAttribute("href").substring(1) === current) {
        item.classList.add("active");
      }
    });

    // Navbar scroll effect
    const navbar = document.getElementById("navbar");
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.style.padding = "10px 0";
      } else {
        navbar.style.padding = "15px 0";
      }
    }
  });
}

// Simple Theme Toggle with Gold theme
function initializeThemeSystem() {
  const themeToggle = document.getElementById("theme-toggle");
  const html = document.documentElement;

  // Check for saved theme preference
  const savedTheme = localStorage.getItem("theme") || "dark";
  html.setAttribute("data-theme", savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = html.getAttribute("data-theme");
      const newTheme = currentTheme === "light" ? "dark" : "light";

      // Add ripple effect
      createRippleEffect(themeToggle);

      // Change theme
      html.setAttribute("data-theme", newTheme);
      localStorage.setItem("theme", newTheme);

      // Update particles color if loaded
      if (particlesLoaded && window.pJSDom && window.pJSDom[0]) {
        const particles = window.pJSDom[0].pJS.particles;
        const newColor = newTheme === "dark" ? "#e6c35a" : "#d4af37";
        particles.color.value = newColor;
        particles.line_linked.color = newColor;
      }
    });
  }
}

function createRippleEffect(element) {
  const ripple = document.createElement("div");
  ripple.style.position = "absolute";
  ripple.style.borderRadius = "50%";
  ripple.style.background = "rgba(212, 175, 55, 0.6)";
  ripple.style.transform = "scale(0)";
  ripple.style.animation = "ripple 0.6s linear";
  ripple.style.left = "50%";
  ripple.style.top = "50%";
  ripple.style.width = "100px";
  ripple.style.height = "100px";
  ripple.style.marginLeft = "-50px";
  ripple.style.marginTop = "-50px";
  ripple.style.pointerEvents = "none";

  element.style.position = "relative";
  element.appendChild(ripple);

  setTimeout(() => {
    ripple.remove();
  }, 600);
}

// Initialize animations
function initializeAnimations() {
  // Typing effect for name
  const typingText = document.querySelector(".home-title");
  if (typingText) {
    const text = typingText.textContent;
    typingText.textContent = "";

    let i = 0;
    const typeWriter = () => {
      if (i < text.length) {
        typingText.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
      }
    };

    setTimeout(typeWriter, 1000);
  }

  // Mouse follower effect for home section
  const homeSection = document.getElementById("home");
  if (homeSection) {
    homeSection.addEventListener("mousemove", (e) => {
      const shapes = document.querySelectorAll(".shape");
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;

      shapes.forEach((shape, index) => {
        const speed = (index + 1) * 20;
        const xOffset = (x - 0.5) * speed;
        const yOffset = (y - 0.5) * speed;
        shape.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
      });
    });
  }
}

// Skills section animations
function initializeSkills() {
  const skillItems = document.querySelectorAll(".skill-item");

  // Animate skill items
  const animateSkillItems = () => {
    skillItems.forEach((item, index) => {
      setTimeout(() => {
        item.style.animation = "slideInUp 0.5s ease forwards";
      }, index * 100);
    });
  };

  // Intersection Observer for skills section
  const skillsSection = document.getElementById("skills");
  const skillsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !skillsAnimated) {
          skillsAnimated = true;
          animateSkillItems();
        }
      });
    },
    { threshold: 0.3 }
  );

  if (skillsSection) {
    skillsObserver.observe(skillsSection);
  }
}

// Projects filtering
function initializeProjects() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Remove active class from all buttons
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");

        if (filter === "all" || category === filter) {
          card.style.display = "block";
          card.style.animation = "slideInUp 0.5s ease forwards";
        } else {
          card.style.animation = "fadeOut 0.3s ease forwards";
          setTimeout(() => {
            card.style.display = "none";
          }, 300);
        }
      });
    });
  });
}

// Project Carousel
function initializeProjectCarousel() {
  const carousel = document.getElementById("projectCarousel");
  const prevBtn = document.getElementById("prevProject");
  const nextBtn = document.getElementById("nextProject");
  const dotsContainer = document.getElementById("projectDots");

  if (!carousel) return;

  const cards = carousel.querySelectorAll(".project-card");
  const cardWidth = 380; // card width + gap
  let currentIndex = 0;
  let maxIndex = Math.max(0, cards.length - Math.floor(carousel.parentElement.offsetWidth / cardWidth));

  // Create dots
  for (let i = 0; i <= maxIndex; i++) {
    const dot = document.createElement("button");
    dot.classList.add("carousel-dot");
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }

  function updateCarousel() {
    carousel.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    
    // Update dots
    const dots = dotsContainer.querySelectorAll(".carousel-dot");
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });
  }

  function goToSlide(index) {
    currentIndex = Math.max(0, Math.min(index, maxIndex));
    updateCarousel();
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      currentIndex = currentIndex > 0 ? currentIndex - 1 : maxIndex;
      updateCarousel();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      currentIndex = currentIndex < maxIndex ? currentIndex + 1 : 0;
      updateCarousel();
    });
  }

  // Touch/drag support
  let isDragging = false;
  let startX = 0;
  let scrollLeft = 0;

  carousel.addEventListener("mousedown", (e) => {
    isDragging = true;
    carousel.classList.add("dragging");
    startX = e.pageX - carousel.offsetLeft;
    scrollLeft = currentIndex * cardWidth;
  });

  carousel.addEventListener("mouseleave", () => {
    isDragging = false;
    carousel.classList.remove("dragging");
  });

  carousel.addEventListener("mouseup", () => {
    isDragging = false;
    carousel.classList.remove("dragging");
  });

  carousel.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - carousel.offsetLeft;
    const walk = (x - startX) * 2;
    const newIndex = Math.round((scrollLeft - walk) / cardWidth);
    goToSlide(newIndex);
  });

  // Auto-resize handler
  window.addEventListener("resize", () => {
    maxIndex = Math.max(0, cards.length - Math.floor(carousel.parentElement.offsetWidth / cardWidth));
    if (currentIndex > maxIndex) {
      currentIndex = maxIndex;
      updateCarousel();
    }
  });
}

// Contact form
function initializeContactForm() {
  const contactForm = document.getElementById("contactForm");
  if (!contactForm) return;

  const submitBtn = contactForm.querySelector(".submit-btn");

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Get form data
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);

    // Validate form
    if (!validateForm(data)) return;

    // Show loading state
    submitBtn.classList.add("loading");
    submitBtn.disabled = true;

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Show success message
      showNotification("Message sent successfully!", "success");
      contactForm.reset();
    } catch (error) {
      showNotification("Failed to send message. Please try again.", "error");
    } finally {
      submitBtn.classList.remove("loading");
      submitBtn.disabled = false;
    }
  });
}

// Form validation
function validateForm(data) {
  const { name, email, subject, message } = data;

  if (!name || !email || !subject || !message) {
    showNotification("Please fill in all fields", "error");
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showNotification("Please enter a valid email address", "error");
    return false;
  }

  return true;
}

// Show notification
function showNotification(message, type) {
  const notification = document.createElement("div");
  notification.className = `notification ${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 25px;
    border-radius: 10px;
    color: #1a1a1a;
    font-weight: 500;
    z-index: 10000;
    animation: slideInRight 0.3s ease;
    background: ${type === "success" ? "linear-gradient(135deg, #d4af37, #e6c35a)" : "#ef4444"};
    box-shadow: 0 10px 25px rgba(212, 175, 55, 0.3);
  `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = "slideOutRight 0.3s ease forwards";
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Certification Carousel Navigation
function initializeCertCarousel() {
  const certWrapper = document.querySelector(".cert-wrapper");
  const prevBtn = document.getElementById("prevCert");
  const nextBtn = document.getElementById("nextCert");
  
  if (!certWrapper || !prevBtn || !nextBtn) return;
  
  const cards = certWrapper.querySelectorAll(".cert-card");
  const cardWidth = 350; // card width + gap
  let currentIndex = 0;
  const maxIndex = Math.max(0, cards.length - Math.floor(certWrapper.parentElement.offsetWidth / cardWidth));
  
  function updateCarousel() {
    certWrapper.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
  }
  
  nextBtn.addEventListener("click", () => {
    currentIndex = currentIndex < maxIndex ? currentIndex + 1 : 0;
    updateCarousel();
  });
  
  prevBtn.addEventListener("click", () => {
    currentIndex = currentIndex > 0 ? currentIndex - 1 : maxIndex;
    updateCarousel();
  });
}

// Certification Lightbox
function initializeCertLightbox() {
  const certLightbox = document.getElementById("certLightbox");
  const certLightboxImg = document.getElementById("certLightboxImg");
  const closeCertLightbox = document.getElementById("closeCertLightbox");
  
  if (!certLightbox) return;
  
  // Click on certification images to open lightbox
  document.querySelectorAll(".cert-image").forEach((certImage) => {
    certImage.addEventListener("click", () => {
      const img = certImage.querySelector("img");
      if (img) {
        certLightboxImg.src = img.src;
        certLightbox.classList.add("active");
        document.body.style.overflow = "hidden";
      }
    });
  });
  
  // Close lightbox
  if (closeCertLightbox) {
    closeCertLightbox.addEventListener("click", closeCertLightboxFn);
  }
  
  certLightbox.addEventListener("click", (e) => {
    if (e.target === certLightbox) closeCertLightboxFn();
  });
  
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && certLightbox.classList.contains("active")) {
      closeCertLightboxFn();
    }
  });
  
  function closeCertLightboxFn() {
    certLightbox.classList.remove("active");
    document.body.style.overflow = "visible";
  }
}

// Lightbox functionality
function initializeLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.querySelector(".lightbox-img");
  const lightboxClose = document.querySelector(".lightbox-close");

  if (!lightbox) return;

  // Click on project images to open lightbox
  document.querySelectorAll(".project-img img").forEach((img) => {
    img.addEventListener("click", (e) => {
      lightboxImg.src = img.src;
      lightbox.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("active")) {
      closeLightbox();
    }
  });

  function closeLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "visible";
  }
}

// Scroll effects
function initializeScrollEffects() {
  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const navbarHeight = document.getElementById("navbar")?.offsetHeight || 70;
        const targetPosition = targetElement.offsetTop - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // Parallax effect for hero section
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    const homeContent = document.querySelector(".home-content");

    if (homeContent) {
      homeContent.style.transform = `translateY(${scrolled * 0.1}px)`;
    }
  });
}

// Resize handler
window.addEventListener("resize", () => {
  // Update particles count based on screen size
  if (particlesLoaded && window.pJSDom && window.pJSDom[0]) {
    const newCount = window.innerWidth < 768 ? 40 : 100;
    window.pJSDom[0].pJS.particles.number.value = newCount;
    window.pJSDom[0].pJS.fn.particlesRefresh();
  }
});

// Add CSS animations
const style = document.createElement("style");
style.textContent = `
@keyframes ripple {
  to {
    transform: scale(4);
    opacity: 0;
  }
}

@keyframes fadeOut {
  to {
    opacity: 0;
    transform: translateY(20px);
  }
}

@keyframes slideOutRight {
  to {
    transform: translateX(100%);
    opacity: 0;
  }
}

@keyframes slideInRight {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.notification {
  box-shadow: 0 10px 25px rgba(212, 175, 55, 0.3);
}
`;
document.head.appendChild(style);
