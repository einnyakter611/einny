document.addEventListener('DOMContentLoaded', () => {
  // 1. Staggered Entrance Animations
  const animatedText = document.querySelectorAll('.animate-up');
  const animatedVisual = document.querySelector('.animate-fade');

  animatedText.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add('visible');
    }, 150 * (index + 1));
  });

  if (animatedVisual) {
    setTimeout(() => {
      animatedVisual.classList.add('visible');
    }, 450);
  }

  // 2. Subtle Mouse-Move Parallax on Portrait
  const heroSection = document.getElementById('hero');
  const heroImage = document.getElementById('heroImage');

  if (heroSection && heroImage) {
    heroSection.addEventListener('mousemove', (e) => {
      const { innerWidth, innerHeight } = window;
      const xOffset = ((e.clientX / innerWidth) - 0.5) * 18;
      const yOffset = ((e.clientY / innerHeight) - 0.5) * 18;

      heroImage.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
    });

    heroSection.addEventListener('mouseleave', () => {
      heroImage.style.transform = 'translate(0px, 0px)';
    });
  }
});

// navigation

// Navigation Bar Scroll Effect & Mobile Toggle
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Add solid backdrop on scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Toggle mobile menu
if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close menu when a link is clicked & update active state
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');

      navLinks.forEach((item) => item.classList.remove('active'));
      link.classList.add('active');
    });
  });
}


// Footer

// Footer Dynamic Year & Smooth Back to Top
document.addEventListener('DOMContentLoaded', () => {
  const yearSpan = document.getElementById('currentYear');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});

// About Section Code

// About Section Scroll Reveal & Animated Counters
document.addEventListener('DOMContentLoaded', () => {
  const aboutSection = document.getElementById('about');
  const revealElements = document.querySelectorAll('.reveal-left, .reveal-right');
  const statNumbers = document.querySelectorAll('.stat-number');
  let countersStarted = false;

  const animateCounters = () => {
    statNumbers.forEach((stat) => {
      const target = +stat.getAttribute('data-target');
      const duration = 1600; // ms
      const stepTime = 20;
      const increment = target / (duration / stepTime);
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          stat.textContent = target;
          clearInterval(timer);
        } else {
          stat.textContent = Math.floor(current);
        }
      }, stepTime);
    });
  };

  if (aboutSection) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElements.forEach((el) => el.classList.add('visible'));

            if (!countersStarted) {
              animateCounters();
              countersStarted = true;
            }
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(aboutSection);
  }
});

// About Section Code

// About Section Scroll Reveal & Animated Counters
document.addEventListener('DOMContentLoaded', () => {
  const aboutSection = document.getElementById('about');
  const revealElements = document.querySelectorAll('.reveal-left, .reveal-right');
  const statNumbers = document.querySelectorAll('.stat-number');
  let countersStarted = false;

  const animateCounters = () => {
    statNumbers.forEach((stat) => {
      const target = +stat.getAttribute('data-target');
      const duration = 1600; // ms
      const stepTime = 20;
      const increment = target / (duration / stepTime);
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          stat.textContent = target;
          clearInterval(timer);
        } else {
          stat.textContent = Math.floor(current);
        }
      }, stepTime);
    });
  };

  if (aboutSection) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElements.forEach((el) => el.classList.add('visible'));

            if (!countersStarted) {
              animateCounters();
              countersStarted = true;
            }
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(aboutSection);
  }
});

// Services Section Code
// Services Section: Spotlight Effect, Scroll Reveal & Contact Form Auto-Fill
document.addEventListener('DOMContentLoaded', () => {
  const serviceCards = document.querySelectorAll('.service-card');
  const serviceLinks = document.querySelectorAll('.service-link');
  const subjectInput = document.getElementById('subject');

  // 1. Cursor spotlight tracking on cards
  serviceCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--y', `${e.clientY - rect.top}px`);
    });
  });

  // 2. Pre-fill Contact form subject when clicking "Request Service"
  serviceLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const inquirySubject = link.getAttribute('data-inquiry');
      if (subjectInput && inquirySubject) {
        subjectInput.value = inquirySubject;
      }
    });
  });

  // 3. Staggered scroll entrance
  const servicesSection = document.getElementById('services');
  if (servicesSection) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            serviceCards.forEach((card, idx) => {
              setTimeout(() => card.classList.add('visible'), 140 * idx);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(servicesSection);
  }
});

// Skill Section Code

// Skills Section: Category Filtering & Scroll-Triggered Progress Bars
document.addEventListener('DOMContentLoaded', () => {
  const skillsSection = document.getElementById('skills');
  const progressFills = document.querySelectorAll('.progress-fill');
  const tabBtns = document.querySelectorAll('.tab-btn');
  const skillCards = document.querySelectorAll('.skill-card');
  let barsAnimated = false;

  const animateBars = () => {
    progressFills.forEach((bar) => {
      const targetWidth = bar.getAttribute('data-width');
      bar.style.width = targetWidth;
    });
  };

  // Trigger bar animation on scroll into view
  if (skillsSection) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !barsAnimated) {
            animateBars();
            barsAnimated = true;
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(skillsSection);
  }

  // Category tab filtering
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      skillCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hide');
        } else {
          card.classList.add('hide');
        }
      });
    });
  });
});

// Contact Section Code


// Contact Section: Form Validation & Submission State
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (!contactForm) return;

  const setError = (inputId, errorId, message) => {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (input) input.classList.add('invalid');
    if (errorEl) errorEl.textContent = message;
  };

  const clearErrors = () => {
    contactForm.querySelectorAll('input, textarea').forEach((el) => {
      el.classList.remove('invalid');
    });
    contactForm.querySelectorAll('.error-msg').forEach((el) => {
      el.textContent = '';
    });
    if (formStatus) {
      formStatus.textContent = '';
      formStatus.className = 'form-status';
    }
  };

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let isValid = true;

    if (name.length < 2) {
      setError('name', 'nameError', 'Please enter your name.');
      isValid = false;
    }

    if (!emailPattern.test(email)) {
      setError('email', 'emailError', 'Please enter a valid email address.');
      isValid = false;
    }

    if (subject.length < 3) {
      setError('subject', 'subjectError', 'Please enter a subject.');
      isValid = false;
    }

    if (message.length < 10) {
      setError('message', 'messageError', 'Message should be at least 10 characters.');
      isValid = false;
    }

    if (!isValid) {
      formStatus.textContent = 'Please fix the highlighted fields above.';
      formStatus.classList.add('error');
      return;
    }

    // Simulated submission feedback (connect Formspree, EmailJS, or a backend endpoint here)
    formStatus.textContent = 'Thanks for reaching out! Your message is ready to send.';
    formStatus.classList.add('success');
    contactForm.reset();
  });
});


document.addEventListener('DOMContentLoaded', () => {
  const servicesSection = document.getElementById('services');
  const serviceCards = document.querySelectorAll('.service-card');
  const serviceLinks = document.querySelectorAll('.service-link');
  const subjectInput = document.getElementById('subject');

  // 1. Interactive cursor spotlight glow on each card
  serviceCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--x', `${x}px`);
      card.style.setProperty('--y', `${y}px`);
    });
  });

  // 2. Auto-fill Contact form subject when clicking "Request Service"
  serviceLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const inquirySubject = link.getAttribute('data-inquiry');
      if (subjectInput && inquirySubject) {
        subjectInput.value = inquirySubject;
      }
    });
  });

  // 3. Staggered scroll-reveal animation
  if (servicesSection && serviceCards.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            serviceCards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('visible');
              }, 140 * index);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(servicesSection);
  }
});

// // Gallery Section: Category Filtering & Lightbox Modal
document.addEventListener('DOMContentLoaded', () => {
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('galleryLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  // 1. Category filter tabs
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const selected = btn.getAttribute('data-filter');
      galleryItems.forEach((item) => {
        const category = item.getAttribute('data-category');
        if (selected === 'all' || category === selected) {
          item.classList.remove('hide');
        } else {
          item.classList.add('hide');
        }
      });
    });
  });

  // 2. Open lightbox on item click
  if (lightbox && lightboxImg && lightboxCaption) {
    galleryItems.forEach((item) => {
      item.addEventListener('click', () => {
        const img = item.querySelector('.gallery-img');
        const caption = item.getAttribute('data-caption') || (img ? img.alt : '');
        if (!img) return;

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = caption;
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      lightboxImg.src = '';
    };

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) {
        closeLightbox();
      }
    });
  }
});

// Project 

document.addEventListener('DOMContentLoaded', () => {
  const projectsSection = document.getElementById('projects');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (!projectsSection) return;

  // 1. Category Filter Controls
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const selectedFilter = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const isMatch = selectedFilter === 'all' || category === selectedFilter;

        if (isMatch) {
          card.style.display = '';
          requestAnimationFrame(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          });
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(16px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });

  // 2. Touch / Mobile Tap Support for 4-Button Overlay
  projectCards.forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.overlay-btn')) return;

      const isActive = card.classList.contains('overlay-open');
      projectCards.forEach((c) => c.classList.remove('overlay-open'));

      if (!isActive) {
        card.classList.add('overlay-open');
      }
    });
  });

  // Close open overlay when tapping outside a project card
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.project-card')) {
      projectCards.forEach((c) => c.classList.remove('overlay-open'));
    }
  });

  // 3. Staggered Scroll Entrance Animation
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          projectCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(24px)';
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.35s ease, box-shadow 0.35s ease';

            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 130 * index);
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  observer.observe(projectsSection);
});


