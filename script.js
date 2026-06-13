/*
========================================================================
   SCRIPT.JS - Kalkidan Wudineh Portfolio
   Interactive Elements, Animations, Scroll Tracking, and Typing Effects
========================================================================
*/

document.addEventListener("DOMContentLoaded", () => {

  /* --- 1. MOBILE NAVIGATION MENU --- */
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (menuToggle && navMenu) {
    // Toggle menu visibility
    menuToggle.addEventListener("click", () => {
      menuToggle.classList.toggle("active");
      navMenu.classList.toggle("active");
    });

    // Close menu when clicking any nav link
    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        menuToggle.classList.remove("active");
        navMenu.classList.remove("active");
      });
    });
  }

  /* --- 2. HERO TYPING ANIMATION --- */
  const typedTextSpan = document.querySelector(".typed-text");
  const textArray = [
    "Hi, I am Kalkidan Wudineh",
    "Full Stack Web Developer",
    "I build real-world web applications"
  ];
  const typingDelay = 80;
  const erasingDelay = 40;
  const newTextDelay = 2000; // Delay between phrases
  let textArrayIndex = 0;
  let charIndex = 0;

  function type() {
    if (!typedTextSpan) return;
    
    if (charIndex < textArray[textArrayIndex].length) {
      typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
      charIndex++;
      setTimeout(type, typingDelay);
    } else {
      setTimeout(erase, newTextDelay);
    }
  }

  function erase() {
    if (!typedTextSpan) return;

    if (charIndex > 0) {
      typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, erasingDelay);
    } else {
      textArrayIndex++;
      if (textArrayIndex >= textArray.length) textArrayIndex = 0;
      setTimeout(type, typingDelay + 400);
    }
  }

  // Initialize typing animation after a small delay
  if (typedTextSpan) {
    setTimeout(type, 1000);
  }

  /* --- 3. SCROLL PROGRESS & HEADER EFFECT & ACTIVE LINKS --- */
  const scrollProgress = document.getElementById("scroll-progress");
  const header = document.querySelector("header");
  const sections = document.querySelectorAll("section[id]");

  function handleScroll() {
    const scrollY = window.scrollY;
    
    // A. Scroll Progress Bar
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollableHeight > 0) {
      const scrolledPercentage = (scrollY / scrollableHeight) * 100;
      if (scrollProgress) {
        scrollProgress.style.width = scrolledPercentage + "%";
      }
    }

    // B. Header Background Transform
    if (header) {
      if (scrollY > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }

    // C. Active Link Highlighting
    let currentSectionId = "";
    const headerHeight = header ? header.offsetHeight : 80;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - headerHeight - 100;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute("id");
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentSectionId}`) {
          link.classList.add("active");
        }
      });
    }
  }

  window.addEventListener("scroll", handleScroll);
  // Run on load to set initial state
  handleScroll();

  /* --- 4. SCROLL REVEAL & SKILLS PROGRESS ANIMATION --- */
  const revealElements = document.querySelectorAll(".scroll-reveal");

  function animateSkills() {
    const skillBars = document.querySelectorAll(".skill-progress-bar");
    skillBars.forEach(bar => {
      const styleAttr = bar.getAttribute("style") || "";
      const match = styleAttr.match(/--progress:\s*([^;%]+)%/);
      if (match && match[1]) {
        const progressValue = match[1].trim() + "%";
        bar.style.width = progressValue;
      }
    });
  }

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        
        // If the revealed element is the skills section, animate progress bars
        if (entry.target.id === "skills") {
          animateSkills();
        }
        
        observer.unobserve(entry.target); // stop observing once triggered
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  /* --- 5. CONTACT FORM INTERCEPT & TOAST FEEDBACK --- */
  const contactForm = document.getElementById("contact-form");
  const toast = document.getElementById("feedback-toast");
  const toastCloseBtn = document.getElementById("toast-close-btn");
  let toastTimeout;

  function showToast() {
    if (!toast) return;
    
    // Clear any pending timeout
    clearTimeout(toastTimeout);
    
    // Reset classes
    toast.classList.remove("hidden");
    // Small delay to trigger CSS transition
    setTimeout(() => {
      toast.classList.add("show");
    }, 10);

    // Auto close toast after 5 seconds
    toastTimeout = setTimeout(hideToast, 5000);
  }

  function hideToast() {
    if (!toast) return;
    
    toast.classList.remove("show");
    // Wait for animation transition to complete before adding hidden
    setTimeout(() => {
      toast.classList.add("hidden");
    }, 400);
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      // Client-side validation check
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (name && email && message) {
        // Form is valid - display success notification toast
        showToast();
        // Clear input values
        contactForm.reset();
      }
    });
  }

  if (toastCloseBtn) {
    toastCloseBtn.addEventListener("click", hideToast);
  }
});
