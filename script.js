/**
 * Abubakar Ishaq Portfolio Website Script
 * Fully modular design, optimized performance, accessible features.
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================================================
  // 1. STATE & GLOBAL CONFIGURATION
  // ==========================================================================
  const state = {
    theme: localStorage.getItem('theme') || 'dark',
    activeFilters: 'all',
    searchQuery: '',
    mouse: { x: 0, y: 0, targetX: 0, targetY: 0 },
    isMobileMenuOpen: false
  };

  // UI Element Cache
  const els = {
    body: document.body,
    preloader: document.getElementById('preloader'),
    preloaderProgress: document.querySelector('.preloader-progress'),
    scrollProgress: document.getElementById('scroll-bar'),
    header: document.querySelector('.header'),
    themeToggle: document.getElementById('theme-toggle'),
    hamburger: document.getElementById('hamburger-menu'),
    navMenu: document.getElementById('nav-menu'),
    navLinks: document.querySelectorAll('.nav-link'),
    cursorDot: document.getElementById('cursor-dot'),
    cursorOutline: document.getElementById('cursor-outline'),
    typingText: document.getElementById('typing-text'),
    statNumbers: document.querySelectorAll('.stat-number'),
    skillFills: document.querySelectorAll('.skill-progress-fill'),
    projectSearch: document.getElementById('project-search'),
    filterBtns: document.querySelectorAll('.filter-btn'),
    projectsGrid: document.getElementById('projects-grid'),
    projectCards: document.querySelectorAll('.project-card'),
    searchFallback: document.getElementById('search-fallback'),
    contactForm: document.getElementById('contact-form'),
    lightbox: document.getElementById('lightbox-modal'),
    lightboxImg: document.getElementById('lightbox-image'),
    lightboxTitle: document.getElementById('lightbox-title'),
    lightboxClose: document.getElementById('lightbox-close'),
    backToTop: document.getElementById('back-to-top')
  };

  // ==========================================================================
  // 2. PRELOADER & SCROLL INITIALIZATION
  // ==========================================================================
  // Simulate preloader progress animation for smooth experience
  let progress = 0;
  const progressInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 15) + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(progressInterval);
    }
    if (els.preloaderProgress) {
      els.preloaderProgress.style.width = `${progress}%`;
    }
  }, 100);

  window.addEventListener('load', () => {
    clearInterval(progressInterval);
    if (els.preloaderProgress) {
      els.preloaderProgress.style.width = '100%';
    }
    
    setTimeout(() => {
      if (els.preloader) {
        els.preloader.style.transition = 'opacity 0.6s ease, visibility 0.6s';
        els.preloader.style.opacity = '0';
        els.preloader.style.visibility = 'hidden';
      }
      // Trigger animations
      initializeAnimations();
    }, 400);
  });

  // Scroll Progress Bar & Sticky Header
  window.addEventListener('scroll', () => {
    const windowScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (windowScroll / height) * 100;
    
    if (els.scrollProgress) {
      els.scrollProgress.style.width = `${scrolled}%`;
    }

    // Sticky Nav
    if (windowScroll > 50) {
      els.header.classList.add('sticky');
    } else {
      els.header.classList.remove('sticky');
    }

    // Back to Top Button visibility
    if (windowScroll > 600) {
      els.backToTop.classList.add('show');
    } else {
      els.backToTop.classList.remove('show');
    }

    // Scrollspy active highlighting
    updateScrollspy(windowScroll);
  });

  // Back to Top functionality
  if (els.backToTop) {
    els.backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ==========================================================================
  // 3. THEME MANAGEMENT
  // ==========================================================================
  const applyTheme = (themeName) => {
    if (themeName === 'light') {
      els.body.classList.add('light-theme');
      els.body.classList.remove('dark-theme');
    } else {
      els.body.classList.add('dark-theme');
      els.body.classList.remove('light-theme');
    }
    localStorage.setItem('theme', themeName);
    state.theme = themeName;
  };

  // Init Theme
  applyTheme(state.theme);

  if (els.themeToggle) {
    els.themeToggle.addEventListener('click', () => {
      const targetTheme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme(targetTheme);
      showToast(`<i class="fa-solid fa-circle-info"></i> Switched to ${targetTheme} mode!`, 'info');
    });
  }

  // ==========================================================================
  // 4. NAVIGATION & MOBILE HAMBURGER
  // ==========================================================================
  const toggleMobileMenu = () => {
    state.isMobileMenuOpen = !state.isMobileMenuOpen;
    els.hamburger.classList.toggle('active');
    els.navMenu.classList.toggle('active');
    els.hamburger.setAttribute('aria-expanded', state.isMobileMenuOpen);
  };

  if (els.hamburger) {
    els.hamburger.addEventListener('click', toggleMobileMenu);
  }

  // Close Mobile Menu on Link Clicks
  els.navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (state.isMobileMenuOpen) {
        toggleMobileMenu();
      }
    });
  });

  // Scrollspy Active Highlighting Logic
  const updateScrollspy = (scrollPos) => {
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      
      if (scrollPos > sectionTop && scrollPos <= sectionTop + sectionHeight) {
        els.navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  // ==========================================================================
  // 5. CUSTOM CURSOR & HOVER INTERACTION
  // ==========================================================================
  document.addEventListener('mousemove', (e) => {
    state.mouse.targetX = e.clientX;
    state.mouse.targetY = e.clientY;
  });

  // Interpolation / Lag for fluid movement
  const renderCursor = () => {
    const ease = 0.15;
    
    state.mouse.x += (state.mouse.targetX - state.mouse.x) * ease;
    state.mouse.y += (state.mouse.targetY - state.mouse.y) * ease;

    if (els.cursorDot) {
      els.cursorDot.style.left = `${state.mouse.targetX}px`;
      els.cursorDot.style.top = `${state.mouse.targetY}px`;
    }
    if (els.cursorOutline) {
      els.cursorOutline.style.left = `${state.mouse.x}px`;
      els.cursorOutline.style.top = `${state.mouse.y}px`;
    }

    requestAnimationFrame(renderCursor);
  };
  requestAnimationFrame(renderCursor);

  // Hover states classes on interactive nodes
  const hoverables = 'a, button, .filter-btn, .project-card, .btn-cert, .social-icon, input, textarea, select';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverables)) {
      els.body.classList.add('hovered-link');
    }
  });
  
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverables)) {
      els.body.classList.remove('hovered-link');
    }
  });

  // Button Ripple Effects
  document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
      const x = e.clientX - e.target.getBoundingClientRect().left;
      const y = e.clientY - e.target.getBoundingClientRect().top;
      
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // ==========================================================================
  // 6. CANVAS PARTICLES SYSTEM
  // ==========================================================================
  const canvas = document.getElementById('particle-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const maxParticles = 60;
    const connectionDist = 100;
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.size = Math.random() * 2 + 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Border Bounce
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

        // Mouse Repulsion
        const dx = this.x - state.mouse.targetX;
        const dy = this.y - state.mouse.targetY;
        const dist = Math.hypot(dx, dy);
        
        if (dist < 120) {
          const force = (120 - dist) / 120;
          this.x += (dx / dist) * force * 2;
          this.y += (dy / dist) * force * 2;
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = state.theme === 'dark' ? 'rgba(99, 102, 241, 0.4)' : 'rgba(79, 70, 229, 0.25)';
        ctx.fill();
      }
    }

    // Init Particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }

    const animateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p, idx) => {
        p.update();
        p.draw();

        // Connect particles
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.hypot(dx, dy);

          if (dist < connectionDist) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            const alpha = (connectionDist - dist) / connectionDist * 0.15;
            ctx.strokeStyle = state.theme === 'dark' 
              ? `rgba(99, 102, 241, ${alpha})` 
              : `rgba(79, 70, 229, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      });

      requestAnimationFrame(animateParticles);
    };
    animateParticles();
  }

  // ==========================================================================
  // 7. TYPING ANIMATION EFFECT
  // ==========================================================================
  if (els.typingText) {
    const words = ["Software Engineer", "Web Developer", "Problem Solver", "Backend Developer"];
    let wordIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typeDelay = 100;

    const type = () => {
      const currentWord = words[wordIdx];
      
      if (isDeleting) {
        els.typingText.textContent = currentWord.substring(0, charIdx - 1);
        charIdx--;
        typeDelay = 50;
      } else {
        els.typingText.textContent = currentWord.substring(0, charIdx + 1);
        charIdx++;
        typeDelay = 120;
      }

      if (!isDeleting && charIdx === currentWord.length) {
        isDeleting = true;
        typeDelay = 1800; // Pause at end of word
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        wordIdx = (wordIdx + 1) % words.length;
        typeDelay = 500; // Pause before typing new word
      }

      setTimeout(type, typeDelay);
    };
    
    // Start Typing sequence
    setTimeout(type, 1000);
  }

  // ==========================================================================
  // 8. SCROLL REVEAL & GSAP ANIMATIONS
  // ==========================================================================
  const initializeAnimations = () => {
    // Check if GSAP is available
    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);

      // Register ScrollReveal on components marked with data-reveal
      document.querySelectorAll('[data-reveal]').forEach(el => {
        const type = el.getAttribute('data-reveal');
        let fromVars = { opacity: 0 };

        if (type === 'left') fromVars.x = -60;
        if (type === 'right') fromVars.x = 60;
        if (type === 'bottom') fromVars.y = 50;
        if (type === 'top') fromVars.y = -50;

        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          ...fromVars,
          duration: 0.8,
          ease: 'power2.out'
        });
      });

      // Special visual card hover 3D tilt interaction for desktop
      document.querySelectorAll('.profile-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          
          gsap.to(card, {
            rotateY: x * 0.08,
            rotateX: -y * 0.08,
            ease: 'power2.out',
            duration: 0.4
          });
        });

        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            rotateY: 0,
            rotateX: 0,
            ease: 'power2.out',
            duration: 0.6
          });
        });
      });
      
    } else {
      // Fallback: simple CSS reveal logic if CDNs are blocked
      const observerOptions = { threshold: 0.15 };
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      }, observerOptions);

      document.querySelectorAll('[data-reveal]').forEach(el => {
        el.classList.add('fallback-reveal');
        observer.observe(el);
      });
    }

    // Initialize triggers that happen on scroll: counters and skill bars
    initCountersObserver();
    initSkillsObserver();
  };

  // Numeric Counter Animation Observer
  const initCountersObserver = () => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const numEl = entry.target;
          const targetNum = parseInt(numEl.getAttribute('data-count'), 10);
          animateNumber(numEl, targetNum);
          observer.unobserve(numEl);
        }
      });
    }, { threshold: 0.5 });

    els.statNumbers.forEach(num => observer.observe(num));
  };

  const animateNumber = (element, target) => {
    let current = 0;
    const duration = 1500; // ms
    const stepTime = Math.max(Math.floor(duration / target), 15);
    
    const timer = setInterval(() => {
      current += Math.ceil(target / (duration / stepTime));
      if (current >= target) {
        element.textContent = target;
        clearInterval(timer);
      } else {
        element.textContent = current;
      }
    }, stepTime);
  };

  // Skill progress fill triggers
  const initSkillsObserver = () => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          els.skillFills.forEach(fill => {
            const percent = fill.style.getPropertyValue('--percent');
            fill.style.width = percent;
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
      observer.observe(skillsSection);
    }
  };

  // ==========================================================================
  // 9. PROJECT SEARCH & FILTER MECHANICS
  // ==========================================================================
  const renderProjects = () => {
    let visibleCount = 0;

    els.projectCards.forEach(card => {
      const category = card.getAttribute('data-category');
      const name = card.getAttribute('data-name').toLowerCase();
      const tech = card.getAttribute('data-tech').toLowerCase();
      
      const matchesCategory = state.activeFilters === 'all' || category === state.activeFilters;
      const matchesSearch = name.includes(state.searchQuery) || tech.includes(state.searchQuery);

      if (matchesCategory && matchesSearch) {
        card.style.display = 'block';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        }, 50);
        visibleCount++;
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.85)';
        setTimeout(() => {
          card.style.display = 'none';
        }, 300);
      }
    });

    // Check Fallback state
    if (visibleCount === 0) {
      els.searchFallback.style.display = 'block';
    } else {
      els.searchFallback.style.display = 'none';
    }
  };

  // Category filter buttons
  els.filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      els.filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.activeFilters = btn.getAttribute('data-filter');
      renderProjects();
    });
  });

  // Search input
  if (els.projectSearch) {
    els.projectSearch.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.toLowerCase().trim();
      renderProjects();
    });
  }

  // ==========================================================================
  // 10. LIGHTBOX CERTIFICATE MODAL
  // ==========================================================================
  const openLightbox = (imageSrc, titleText) => {
    if (!els.lightbox) return;
    els.lightboxImg.src = imageSrc;
    els.lightboxImg.alt = titleText;
    els.lightboxTitle.textContent = titleText;
    
    els.lightbox.classList.add('active');
    els.lightbox.setAttribute('aria-hidden', 'false');
    els.body.style.overflow = 'hidden'; // Lock background scroll
    els.lightboxClose.focus();
  };

  const closeLightbox = () => {
    if (!els.lightbox) return;
    els.lightbox.classList.remove('active');
    els.lightbox.setAttribute('aria-hidden', 'true');
    els.body.style.overflow = ''; // Restore scroll
  };

  document.querySelectorAll('.btn-cert-preview').forEach(btn => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-cert-img');
      const title = btn.getAttribute('data-cert-title');
      openLightbox(src, title);
    });
  });

  if (els.lightboxClose) {
    els.lightboxClose.addEventListener('click', closeLightbox);
  }

  if (els.lightbox) {
    els.lightbox.addEventListener('click', (e) => {
      if (e.target === els.lightbox) {
        closeLightbox();
      }
    });
  }

  // Close lightbox on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && els.lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });

  // ==========================================================================
  // 11. CONTACT FORM VALIDATION & SUBMISSION
  // ==========================================================================
  const validateField = (inputEl, errorEl, checkFn) => {
    const parent = inputEl.closest('.form-group');
    const isValid = checkFn(inputEl.value);
    
    if (parent) {
      if (!isValid) {
        parent.classList.add('has-error');
      } else {
        parent.classList.remove('has-error');
      }
    }
    return isValid;
  };

  if (els.contactForm) {
    const inputs = {
      name: document.getElementById('form-name'),
      email: document.getElementById('form-email'),
      subject: document.getElementById('form-subject'),
      message: document.getElementById('form-message')
    };

    const errors = {
      name: document.getElementById('name-error'),
      email: document.getElementById('email-error'),
      subject: document.getElementById('subject-error'),
      message: document.getElementById('message-error')
    };

    // Validation Check Functions
    const checkers = {
      name: val => val.trim().length >= 2,
      email: val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      subject: val => val.trim().length >= 3,
      message: val => val.trim().length >= 10
    };

    // Attach Blur / Input real-time validation checks
    Object.keys(inputs).forEach(key => {
      const input = inputs[key];
      const check = checkers[key];
      
      input.addEventListener('blur', () => validateField(input, errors[key], check));
      input.addEventListener('input', () => {
        if (input.closest('.form-group').classList.contains('has-error')) {
          validateField(input, errors[key], check);
        }
      });
    });

    els.contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isFormValid = true;
      Object.keys(inputs).forEach(key => {
        const isValid = validateField(inputs[key], errors[key], checkers[key]);
        if (!isValid) isFormValid = false;
      });

      if (isFormValid) {
        const btnSubmit = document.getElementById('btn-submit');
        btnSubmit.disabled = true;
        btnSubmit.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';

        // Simulate secure API endpoint dispatch
        setTimeout(() => {
          showToast('<i class="fa-solid fa-circle-check"></i> Thank you! Message sent successfully.', 'success');
          els.contactForm.reset();
          btnSubmit.disabled = false;
          btnSubmit.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
          
          // Clear validation errors
          document.querySelectorAll('.form-group').forEach(group => group.classList.remove('has-error'));
        }, 1500);
      } else {
        showToast('<i class="fa-solid fa-triangle-exclamation"></i> Please fix validation errors.', 'danger');
      }
    });
  }

  // ==========================================================================
  // 12. TOAST NOTIFICATION UTILITY
  // ==========================================================================
  const showToast = (message, type = 'success') => {
    const container = els.toastContainer;
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <div class="toast-icon"></div>
      <div class="toast-message">${message}</div>
    `;

    container.appendChild(toast);

    // Fade-in
    setTimeout(() => {
      toast.classList.add('show');
    }, 50);

    // Auto dismiss after 4 seconds
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 4000);
  };
});
