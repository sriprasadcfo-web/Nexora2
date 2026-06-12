/**
 * Nexora Interactive Logic
 * Controls: Particle canvas, sticky navbar, mobile menu, paradigm slider, consultation booking wizard.
 */

document.addEventListener('DOMContentLoaded', () => {
  initParticleBackground();
  initStickyNavbar();
  initMobileMenu();
  initParadigmComparison();
  initConsultationWizard();
  initContactForm();
  initLanguageSelector();
});

/* ==========================================
   1. HIGH-TECH CANVAS PARTICLE BACKGROUND
   ========================================== */
function initParticleBackground() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: null, y: null, radius: 150 };

  // Responsive sizes
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Track mouse coordinates
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3;
      this.baseOpacity = Math.random() * 0.4 + 0.1;
      this.color = '#00F0FF';
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // Wrap-around screen bounds
      if (this.x < 0) this.x = canvas.width;
      if (this.x > canvas.width) this.x = 0;
      if (this.y < 0) this.y = canvas.height;
      if (this.y > canvas.height) this.y = 0;

      // Interactive mouse attraction/repulsion
      if (mouse.x !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          this.x -= (dx / distance) * force * 0.5;
          this.y -= (dy / distance) * force * 0.5;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.baseOpacity;
      ctx.fill();
    }
  }

  function init() {
    particles = [];
    // Calculate count based on viewport width (less on mobile, more on desktop)
    const particleCount = Math.min(Math.floor(window.innerWidth / 15), 90);
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
  }
  init();

  // Redraw particles when window size updates significantly
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(init, 300);
  });

  function drawConnections() {
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        const dx = particles[a].x - particles[b].x;
        const dy = particles[a].y - particles[b].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 110) {
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          // Fades based on distance
          const opacity = (1 - (distance / 110)) * 0.08;
          ctx.strokeStyle = '#3B82F6';
          ctx.lineWidth = 0.5;
          ctx.globalAlpha = opacity;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }

    drawConnections();
    requestAnimationFrame(animate);
  }
  animate();
}

/* ==========================================
   2. STICKY NAVBAR SCROLL ACTION
   ========================================== */
function initStickyNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('py-3', 'shadow-2xl', 'bg-opacity-80', 'backdrop-blur-md', 'border-b', 'border-white/5');
      navbar.classList.remove('py-5', 'bg-opacity-40');
    } else {
      navbar.classList.remove('py-3', 'shadow-2xl', 'bg-opacity-80', 'border-b', 'border-white/5');
      navbar.classList.add('py-5', 'bg-opacity-40');
    }
  });
}

/* ==========================================
   3. MOBILE NAVIGATION DRAWER
   ========================================== */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');

  if (!menuBtn || !mobileMenu) return;

  function toggleMenu() {
    const isExpanded = mobileMenu.classList.contains('hidden');
    if (isExpanded) {
      mobileMenu.classList.remove('hidden');
      menuIconOpen.classList.add('hidden');
      menuIconClose.classList.remove('hidden');
      // Slide-down animation trigger
      setTimeout(() => {
        mobileMenu.classList.remove('opacity-0', '-translate-y-4');
      }, 10);
    } else {
      mobileMenu.classList.add('opacity-0', '-translate-y-4');
      menuIconOpen.classList.remove('hidden');
      menuIconClose.classList.add('hidden');
      // Delay display hide until animation completes
      setTimeout(() => {
        mobileMenu.classList.add('hidden');
      }, 300);
    }
  }

  menuBtn.addEventListener('click', toggleMenu);

  // Close menu when clicking links
  const mobileLinks = mobileMenu.querySelectorAll('a, button');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (!mobileMenu.classList.contains('hidden')) {
        toggleMenu();
      }
    });
  });
}

/* ==========================================
   4. INTERACTIVE PARADIGM COMPARISON
   ========================================== */
function initParadigmComparison() {
  const toggleBtnTrad = document.getElementById('btn-paradigm-traditional');
  const toggleBtnNexora = document.getElementById('btn-paradigm-nexora');
  const panelTrad = document.getElementById('panel-traditional');
  const panelNexora = document.getElementById('panel-nexora');

  if (!toggleBtnTrad || !toggleBtnNexora || !panelTrad || !panelNexora) return;

  function showParadigm(paradigm) {
    if (paradigm === 'nexora') {
      // Button states
      toggleBtnNexora.classList.add('bg-blue-600', 'text-white', 'shadow-lg', 'shadow-blue-500/20');
      toggleBtnNexora.classList.remove('text-slate-400', 'hover:text-white');
      toggleBtnTrad.classList.remove('bg-blue-600', 'text-white', 'shadow-lg', 'shadow-blue-500/20');
      toggleBtnTrad.classList.add('text-slate-400', 'hover:text-white');

      // Panel states
      panelTrad.classList.add('opacity-0', 'scale-95', 'pointer-events-none', 'absolute');
      panelTrad.classList.remove('relative');

      setTimeout(() => {
        panelTrad.classList.add('hidden');
        panelNexora.classList.remove('hidden');
        setTimeout(() => {
          panelNexora.classList.remove('opacity-0', 'scale-95', 'pointer-events-none');
          panelNexora.classList.add('relative');
        }, 50);
      }, 350);
    } else {
      // Button states
      toggleBtnTrad.classList.add('bg-blue-600', 'text-white', 'shadow-lg', 'shadow-blue-500/20');
      toggleBtnTrad.classList.remove('text-slate-400', 'hover:text-white');
      toggleBtnNexora.classList.remove('bg-blue-600', 'text-white', 'shadow-lg', 'shadow-blue-500/20');
      toggleBtnNexora.classList.add('text-slate-400', 'hover:text-white');

      // Panel states
      panelNexora.classList.add('opacity-0', 'scale-95', 'pointer-events-none', 'absolute');
      panelNexora.classList.remove('relative');

      setTimeout(() => {
        panelNexora.classList.add('hidden');
        panelTrad.classList.remove('hidden');
        setTimeout(() => {
          panelTrad.classList.remove('opacity-0', 'scale-95', 'pointer-events-none');
          panelTrad.classList.add('relative');
        }, 50);
      }, 350);
    }
  }

  toggleBtnTrad.addEventListener('click', () => showParadigm('traditional'));
  toggleBtnNexora.addEventListener('click', () => showParadigm('nexora'));
}

/* ==========================================
   5. MULTI-STEP CONSULTATION WIZARD (MODAL)
   ========================================== */
function initConsultationWizard() {
  const modal = document.getElementById('consultation-modal');
  const openBtns = document.querySelectorAll('.btn-open-booking');
  const closeBtn = document.getElementById('modal-close-btn');
  const stepPanels = document.querySelectorAll('.wizard-step');
  const progressLine = document.getElementById('wizard-progress-line');
  const progressIndicators = document.querySelectorAll('.progress-node');

  // Navigation Buttons
  const btnPrev = document.getElementById('wizard-btn-prev');
  const btnNext = document.getElementById('wizard-btn-next');
  const btnSubmit = document.getElementById('wizard-btn-submit');

  // Step 1 State: Service selector
  const serviceCards = document.querySelectorAll('.wizard-service-card');
  let selectedService = '';

  // Step 2 State: Calendar slot
  const dateSlots = document.querySelectorAll('.calendar-slot');
  let selectedDate = '';
  let selectedTime = '';

  let currentStep = 1;
  const maxStep = 4;

  if (!modal || !closeBtn) return;

  // Global triggers to open modal
  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();

      // Check for predefined service in attributes (e.g., from Services Grid layout)
      const servicePreset = btn.getAttribute('data-service');
      if (servicePreset) {
        selectServiceByName(servicePreset);
      }

      openModal();
    });
  });

  // Modal actions
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  function openModal() {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.classList.add('overflow-hidden');
    // Animate inner layout
    const modalContent = modal.querySelector('.modal-content-panel');
    setTimeout(() => {
      modalContent.classList.remove('scale-95', 'opacity-0');
      modalContent.classList.add('scale-100', 'opacity-100');
    }, 10);

    goToStep(1);
  }

  function closeModal() {
    const modalContent = modal.querySelector('.modal-content-panel');
    modalContent.classList.remove('scale-100', 'opacity-100');
    modalContent.classList.add('scale-95', 'opacity-0');

    setTimeout(() => {
      modal.classList.remove('flex');
      modal.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
      // Reset variables & wizard steps
      resetWizard();
    }, 250);
  }

  // Handle Wizard Steps
  function goToStep(step) {
    if (step < 1 || step > maxStep) return;
    currentStep = step;

    // Show active panel, hide rest
    stepPanels.forEach(panel => {
      if (parseInt(panel.getAttribute('data-step')) === currentStep) {
        panel.classList.remove('hidden');
      } else {
        panel.classList.add('hidden');
      }
    });

    // Update Progress Indicator Layouts
    progressIndicators.forEach((node, idx) => {
      const nodeStep = idx + 1;
      const ring = node.querySelector('.node-ring');
      const text = node.querySelector('.node-text');

      if (nodeStep < currentStep) {
        // Completed step
        ring.classList.add('border-blue-500', 'bg-blue-500');
        ring.classList.remove('border-slate-700', 'bg-slate-900', 'border-cyan-400');
        text.classList.add('text-blue-500');
        text.classList.remove('text-slate-500', 'text-cyan-400');
      } else if (nodeStep === currentStep) {
        // Active step
        ring.classList.add('border-cyan-400', 'bg-slate-900');
        ring.classList.remove('border-blue-500', 'bg-blue-500', 'border-slate-700');
        text.classList.add('text-cyan-400');
        text.classList.remove('text-slate-500', 'text-blue-500');
      } else {
        // Future step
        ring.classList.add('border-slate-700', 'bg-slate-900');
        ring.classList.remove('border-blue-500', 'bg-blue-500', 'border-cyan-400');
        text.classList.add('text-slate-500');
        text.classList.remove('text-blue-500', 'text-cyan-400');
      }
    });

    // Progress line width
    const percentage = ((currentStep - 1) / (maxStep - 1)) * 100;
    progressLine.style.width = `${percentage}%`;

    // Manage Buttons Visibility
    if (currentStep === 1) {
      btnPrev.classList.add('invisible');
      btnNext.classList.remove('hidden');
      btnSubmit.classList.add('hidden');
    } else if (currentStep === 2 || currentStep === 3) {
      btnPrev.classList.remove('invisible');
      btnNext.classList.remove('hidden');
      btnSubmit.classList.add('hidden');
    } else if (currentStep === 4) {
      // Step 4 is Success screen
      btnPrev.classList.add('hidden');
      btnNext.classList.add('hidden');
      btnSubmit.classList.add('hidden');
      populateSuccessScreen();
    }

    validateStepRequirements();
  }

  function validateStepRequirements() {
    let isValid = true;

    if (currentStep === 1) {
      isValid = selectedService !== '';
    } else if (currentStep === 2) {
      isValid = selectedDate !== '' && selectedTime !== '';
    } else if (currentStep === 3) {
      const name = document.getElementById('wizard-name').value.trim();
      const email = document.getElementById('wizard-email').value.trim();
      const role = document.getElementById('wizard-role').value.trim();

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      isValid = name !== '' && emailPattern.test(email) && role !== '';
    }

    btnNext.disabled = !isValid;
    if (!isValid) {
      btnNext.classList.add('opacity-50', 'cursor-not-allowed');
    } else {
      btnNext.classList.remove('opacity-50', 'cursor-not-allowed');
    }
  }

  // Step 1: Select Service Actions
  serviceCards.forEach(card => {
    card.addEventListener('click', () => {
      serviceCards.forEach(c => {
        c.classList.remove('border-cyan-400', 'bg-blue-950/20');
        c.classList.add('border-slate-800', 'bg-slate-900/40');
      });
      card.classList.remove('border-slate-800', 'bg-slate-900/40');
      card.classList.add('border-cyan-400', 'bg-blue-950/20');

      selectedService = card.getAttribute('data-service-name');
      validateStepRequirements();
    });
  });

  function selectServiceByName(name) {
    selectedService = name;
    serviceCards.forEach(card => {
      const cardName = card.getAttribute('data-service-name');
      if (cardName.toLowerCase() === name.toLowerCase()) {
        card.classList.remove('border-slate-800', 'bg-slate-900/40');
        card.classList.add('border-cyan-400', 'bg-blue-950/20');
      } else {
        card.classList.remove('border-cyan-400', 'bg-blue-950/20');
        card.classList.add('border-slate-800', 'bg-slate-900/40');
      }
    });
  }

  // Step 2: Slot Selection Actions
  dateSlots.forEach(slot => {
    slot.addEventListener('click', () => {
      dateSlots.forEach(s => {
        s.classList.remove('border-cyan-400', 'bg-cyan-950/20');
        s.classList.add('border-slate-800', 'bg-slate-900/20');
      });
      slot.classList.remove('border-slate-800', 'bg-slate-900/20');
      slot.classList.add('border-cyan-400', 'bg-cyan-950/20');

      selectedDate = slot.getAttribute('data-date');
      selectedTime = slot.getAttribute('data-time');
      validateStepRequirements();
    });
  });

  // Step 3: Input keyup events for live validation
  const wizardInputs = ['wizard-name', 'wizard-email', 'wizard-role'];
  wizardInputs.forEach(id => {
    const input = document.getElementById(id);
    if (input) {
      input.addEventListener('input', validateStepRequirements);
    }
  });

  // Navigation Click Listeners
  btnPrev.addEventListener('click', () => {
    if (currentStep > 1) goToStep(currentStep - 1);
  });

  btnNext.addEventListener('click', () => {
    if (currentStep === 3) {
      // Perform submission mock
      submitConsultation();
    } else if (currentStep < maxStep) {
      goToStep(currentStep + 1);
    }
  });

  function submitConsultation() {
    // Show loading on Next Button
    btnNext.disabled = true;
    btnNext.innerHTML = `
      <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline-block" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg> Calculating matching algorithms...
    `;

    setTimeout(() => {
      // Restore Button styling
      btnNext.innerHTML = `Continue <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>`;
      goToStep(4);
    }, 1500);
  }

  function populateSuccessScreen() {
    const successDetails = document.getElementById('wizard-success-details');
    if (!successDetails) return;

    const name = document.getElementById('wizard-name').value.trim();
    const email = document.getElementById('wizard-email').value.trim();

    successDetails.innerHTML = `
      <div class="space-y-3 text-slate-300 text-sm">
        <div class="flex justify-between border-b border-white/5 pb-2">
          <span class="text-slate-400">Client:</span>
          <span class="text-white font-medium">${name}</span>
        </div>
        <div class="flex justify-between border-b border-white/5 pb-2">
          <span class="text-slate-400">Service Area:</span>
          <span class="text-cyan-400 font-medium">${selectedService}</span>
        </div>
        <div class="flex justify-between border-b border-white/5 pb-2">
          <span class="text-slate-400">Scheduled Time:</span>
          <span class="text-white font-medium">${selectedDate} @ ${selectedTime}</span>
        </div>
        <div class="flex justify-between pb-1">
          <span class="text-slate-400">Consultation Format:</span>
          <span class="text-white font-medium">Virtual Boardroom (Zoom link sent to ${email})</span>
        </div>
      </div>
    `;
  }

  function resetWizard() {
    currentStep = 1;
    selectedService = '';
    selectedDate = '';
    selectedTime = '';

    // Clear styles
    serviceCards.forEach(c => {
      c.classList.remove('border-cyan-400', 'bg-blue-950/20');
      c.classList.add('border-slate-800', 'bg-slate-900/40');
    });
    dateSlots.forEach(s => {
      s.classList.remove('border-cyan-400', 'bg-cyan-950/20');
      s.classList.add('border-slate-800', 'bg-slate-900/20');
    });

    const wizardForm = document.getElementById('wizard-details-form');
    if (wizardForm) wizardForm.reset();

    btnPrev.classList.remove('hidden');
    btnNext.classList.remove('hidden');
    btnSubmit.classList.add('hidden');
  }
}

/* ==========================================
   6. CONTACT FORM SYSTEM WITH VALIDATION
   ========================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const btn = document.getElementById('contact-submit-btn');
  const successAlert = document.getElementById('contact-success-msg');

  if (!form || !btn) return;

  // Real-time visual feedback on focus/blur
  const inputs = form.querySelectorAll('input, textarea');
  inputs.forEach(input => {
    input.addEventListener('blur', () => {
      if (input.value.trim() === '') {
        input.classList.add('border-red-500/50');
        input.classList.remove('border-white/10', 'border-blue-500/50');
      } else {
        input.classList.remove('border-red-500/50');
        input.classList.add('border-white/10');
      }
    });

    input.addEventListener('input', () => {
      input.classList.remove('border-red-500/50');
      input.classList.add('border-blue-500/50');
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let hasErrors = false;
    inputs.forEach(input => {
      if (input.value.trim() === '') {
        input.classList.add('border-red-500/50');
        input.classList.remove('border-white/10');
        hasErrors = true;
      }
    });

    if (hasErrors) return;

    // Loading state
    const originalText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `
      <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline-block" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg> Transmitting message...
    `;

    setTimeout(() => {
      // Reset button
      btn.disabled = false;
      btn.innerHTML = originalText;

      // Clear inputs
      form.reset();
      inputs.forEach(input => input.classList.remove('border-red-500/50', 'border-blue-500/50'));

      // Show success prompt
      if (successAlert) {
        successAlert.classList.remove('hidden');
        // Auto-fade alert out after 5 seconds
        setTimeout(() => {
          successAlert.classList.add('opacity-0');
          setTimeout(() => {
            successAlert.classList.add('hidden');
            successAlert.classList.remove('opacity-0');
          }, 300);
        }, 5000);
      }
    }, 1800);
  });
}

/* ==========================================
   7. MULTILINGUAL LOCALIZATION SYSTEM
   ========================================== */
const TRANSLATIONS = {
  // Navigation
  "nav_services": { "en": "Services", "si": "සේවාවන්", "ta": "சேவைகள்" },
  "nav_philosophy": { "en": "Philosophy", "si": "දර්ශනය", "ta": "தத்துவம்" },
  "nav_contact": { "en": "Contact", "si": "සම්බන්ධතා", "ta": "தொடர்பு" },
  "nav_cta": { "en": "Book Consultation", "si": "උපදේශනයක් වෙන් කරන්න", "ta": "ஆலோசனை முன்பதிவு" },

  // Hero
  "hero_tag": { "en": "Next-Generation Consulting Paradigm", "si": "මීළඟ පරම්පරාවේ උපදේශන රටාව", "ta": "அடுத்த தலைமுறை ஆலோசனை மாதிரி" },
  "hero_title_1": { "en": "Where Experience Meets", "si": "පළපුරුද්ද සහ අවස්ථාව", "ta": "அனுபவமும் வாய்ப்பும்" },
  "hero_title_2": { "en": "Opportunity", "si": "හමුවන තැන", "ta": "சந்திக்கும் இடம்" },
  "hero_subtitle": { "en": "Empowering Smarter Careers and Corporate Agility with Intelligent Solutions. Bridging executive wisdom and disruptive AI systems.", "si": "බුද්ධිමත් විසඳුම් සමඟින් වඩාත් බුද්ධිමත් වෘත්තීය මාවත් සහ ආයතනික ක්‍රියාශීලීභාවය බලගැන්වීම. විධායක ප්‍රඥාව සහ කෘතිම බුද්ධි ක්‍රමවේදයන් සම්බන්ධ කිරීම.", "ta": "புத்திசாலித்தனமான தீர்வுகளுடன் சிறந்த தொழில் மற்றும் கார்ப்பரேட் சுறுசுறுப்பை மேம்படுத்துதல். நிர்வாக ஞானம் மற்றும் ஏஐ அமைப்புகளை இணைத்தல்." },
  "hero_cta_primary": { "en": "Book a Consultation", "si": "උපදේශනයක් වෙන්කරවා ගන්න", "ta": "ஆலோசனையை முன்பதிவு செய்க" },
  "hero_cta_secondary": { "en": "Explore Services", "si": "සේවාවන් ගවේෂණය කරන්න", "ta": "சேவைகளை ஆராய்க" },

  // Hero Trust Metrics
  "trust_title": { "en": "Proven Metrics Across Elite Organizations", "si": "ප්‍රමුඛ පෙළේ ආයතන පුරා තහවුරු කළ දත්ත", "ta": "உயர்தர நிறுவனங்களில் நிரூபிக்கப்பட்ட தரவு" },
  "metric_placed": { "en": "Executives Placed", "si": "ස්ථානගත කළ විධායකයින්", "ta": "நிர்வாகிகள் பணியமர்த்தல்" },
  "metric_roi": { "en": "Average Advisory ROI", "si": "සාමාන්‍ය උපදේශන ප්‍රතිලාභය (ROI)", "ta": "சராசரி ஆலோசனை வருவாய்" },
  "metric_productivity": { "en": "AI Productivity Boost", "si": "කෘතිම බුද්ධි ඵලදායිතා වර්ධනය", "ta": "ஏஐ உற்பத்தித்திறன் அதிகரிப்பு" },
  "metric_experience": { "en": "Years Industry Advisory", "si": "වසරක කර්මාන්ත උපදේශනය", "ta": "ஆண்டுகள் தொழில் ஆலோசனை" },

  // Services
  "services_tag": { "en": "Service Matrix", "si": "සේවා නාමාවලිය", "ta": "சேவை மேட்ரிக்ஸ்" },
  "services_title": { "en": "Precision Services for Modern Leaders", "si": "නූතන නායකයින් සඳහා නිවැරදි සේවාවන්", "ta": "நவீன தலைவர்களுக்கான துல்லியமான சேவைகள்" },
  "services_subtitle": { "en": "Unlock highly specialized frameworks mapped to professional branding, digital scaling, and corporate oversight.", "si": "වෘත්තීය සන්නාමකරණය, ඩිජිටල් පරිමාණය සහ ආයතනික අධීක්ෂණය සඳහා සකස් කරන ලද විශේෂිත ක්‍රමවේදයන් අත්විඳින්න.", "ta": "தொழில்முறை பிராண்டிங், டிஜிட்டல் அளவீடு மற்றும் கார்ப்பரேட் மேற்பார்வைக்கான மிகவும் சிறப்பு வாய்ந்த கட்டமைப்புகளை அணுகுங்கள்." },

  // Service 1
  "service1_title": { "en": "LinkedIn Optimization", "si": "ලින්ක්ඩ්ඉන් ප්‍රශස්තකරණය", "ta": "லிங்க்ட்இன் மேம்படுத்தல்" },
  "service1_desc": { "en": "Transform your social presence into a strategic magnet. We construct search-optimized copy and brand narratives that attract global venture partners, talent, and board appointments.", "si": "ඔබේ සමාජ මාධ්‍ය පැවැත්ම උපායමාර්ගික ආකර්ෂණයක් බවට පත් කරන්න. අපි ගෝලීය ව්‍යාපාරික හවුල්කරුවන් සහ අධ්‍යක්ෂ මණ්ඩල පත්වීම් ආකර්ෂණය කර ගන්නා සන්නාම කථා සකස් කරමු.", "ta": "உங்கள் சமூக ஊடக இருப்பை ஒரு உத்திசார்ந்த காந்தமாக மாற்றுகிறோம். உலகளாவிய கூட்டு முதலீட்டாளர்கள், திறமையாளர்களை ஈர்க்கும் பிராண்ட் விவரிப்புகளை உருவாக்குகிறோம்." },
  "service1_cta": { "en": "Schedule Brand Audit", "si": "සන්නාම විගණනයක් වෙන් කරන්න", "ta": "பிராண்ட் தணிக்கையை திட்டமிடுங்கள்" },

  // Service 2
  "service2_title": { "en": "AI Productivity", "si": "කෘතිම බුද්ධි ඵලදායිතාව", "ta": "ஏஐ உற்பத்தித்திறன்" },
  "service2_desc": { "en": "Build proprietary knowledge graphs and custom workflows. We implement local LLM agents and customized automations to recapture up to 15 hours per workweek.", "si": "විශේෂිත දැනුම ප්‍රස්තාර සහ කාර්ය ප්‍රවාහයන් ගොඩනඟන්න. සතිපතා පැය 15ක් දක්වා ඉතිරි කර ගැනීම සඳහා අපි ස්වයංක්‍රීය මෙවලම් ක්‍රියාත්මක කරමු.", "ta": "தனிப்பட்ட அறிவு வரைபடங்கள் மற்றும் தனிப்பயன் பணிப்பாய்வுகளை உருவாக்குங்கள். வாராந்திர வேலை நேரத்தில் 15 மணிநேரம் வரை சேமிக்க ஏஐ அமைப்புகளை செயல்படுத்துகிறோம்." },
  "service2_cta": { "en": "Initiate Implementation", "si": "ක්‍රියාත්මක කිරීම අරඹන්න", "ta": "செயல்பாட்டைத் தொடங்குங்கள்" },

  // Service 3
  "service3_title": { "en": "Career Growth", "si": "වෘත්තීය වර්ධනය", "ta": "தொழில் வளர்ச்சி" },
  "service3_desc": { "en": "Strategic career plotting. We map modern industry demands against your competencies, establishing actionable promotion pathways and negotiating peak compensation packages.", "si": "උපායමාර්ගික වෘත්තීය සැලසුම්කරණය. ඔබේ කුසලතා නූතන කර්මාන්ත ඉල්ලුමට ගැලපෙන සේ සකසා උසස්වීම් මාර්ග සහ ඉහළ වැටුප් පැකේජ සාකච්ඡා කර දීමට අපි සහාය වෙමු.", "ta": "மூலோபாய தொழில் திட்டமிடல். உங்கள் திறன்களை நவீன தொழில்துறை தேவைகளுடன் ஒப்பிட்டு, பதவி உயர்வு வழிகளை அமைத்து, சிறந்த ஊதிய தொகுப்புகளைப் பெற உதவுகிறோம்." },
  "service3_cta": { "en": "Map My Pathway", "si": "මගේ වෘත්තීය මාවත සකසන්න", "ta": "எனது வழியை wayside வடிவமைக்கவும்" },

  // Service 4
  "service4_title": { "en": "Executive Branding", "si": "විධායක සන්නාමකරණය", "ta": "நிர்வாக பிராண்டிங்" },
  "service4_desc": { "en": "Positioning founders and corporate officers as visionary thought leaders. Custom ghostwriting, keynotes architecture, and high-impact media placements.", "si": "ආරම්භකයින් සහ ආයතනික නිලධාරීන් දූරදර්ශී මත නායකයින් ලෙස ස්ථානගත කිරීම. සන්නාම ලිපි ලිවීම, ප්‍රධාන දේශන සැලසුම් කිරීම සහ ඉහළ මාධ්‍ය ප්‍රසිද්ධිය ලබා දීම.", "ta": "நிறுவனர்கள் மற்றும் கார்ப்பரேட் அதிகாரிகளை தொலைநோக்கு சிந்தனைத் தலைவர்களாக நிலைநிறுத்துதல். தனிப்பயன் பேச்சுகள் மற்றும் உயர் ஊடக இடங்கள்." },
  "service4_cta": { "en": "Deploy Brand Audit", "si": "සන්නාම විගණනය ක්‍රියාත්මක කරන්න", "ta": "பிராண்ட் தணிக்கையை பயன்படுத்துங்கள்" },

  // Service 5
  "service5_title": { "en": "Compliance & Risk Advisory", "si": "අනුකූලතාවය සහ අවදානම් උපදේශනය", "ta": "இணக்கம் மற்றும் இடர் ஆலோசனை" },
  "service5_desc": { "en": "Aligning tech implementation with cross-border policies. Protect your enterprise intellectual property and align operations with global SOC2, GDPR, and AI compliance standards.", "si": "තාක්ෂණික ක්‍රියාත්මක කිරීම් දේශසීමා ප්‍රතිපත්ති සමඟ සමපාත කිරීම. ඔබේ ව්‍යාපාරයේ බුද්ධිමය දේපළ ආරක්ෂා කර ගෝලීය SOC2, GDPR, සහ AI අනුකූලතා ප්‍රමිතීන් සමඟ සමපාත වන්න.", "ta": "தொழில்நுட்ப இணக்கத்தை எல்லை கடந்த கொள்கைகளுடன் சீரமைத்தல். உலகளாவிய SOC2, GDPR மற்றும் ஏஐ இணக்கத் தரங்களுடன் உங்கள் செயல்பாடுகளை சீரமைத்து பாதுகாக்கவும்." },
  "service5_cta": { "en": "Review Compliance Status", "si": "අනුකූලතා තත්ත්වය සමාලෝචනය කරන්න", "ta": "இணக்க நிலையை மதிப்பாய்வு செய்க" },

  // Service 6
  "service6_title": { "en": "Leadership Development", "si": "නායකත්ව සංවර්ධනය", "ta": "தலைமைத்துவ வளர்ச்சி" },
  "service6_desc": { "en": "Transform managers into high-performance directors. We deliver micro-leadership frameworks covering radical candor, algorithmic management, and remote team building.", "si": "කළමනාකරුවන් ඉහළ කාර්යසාධනයක් සහිත අධ්‍යක්ෂවරුන් බවට පරිවර්තනය කිරීම. අපි රැඩිකල් සෘජු බව සහ දුරස්ථ කණ්ඩායම් ගොඩනැගීමේ නායකත්ව රාමු ලබා දෙන්නෙමු.", "ta": "மேலாளர்களை உயர் செயல்திறன் கொண்ட இயக்குனர்களாக மாற்றுதல். தொலைதூரக் குழுக்களை உருவாக்குவதற்கான தலைமைத்துவக் கட்டமைப்புகளை வழங்குகிறோம்." },
  "service6_cta": { "en": "Initiate Alignment Session", "si": "නායකත්ව සැසියක් අරඹන්න", "ta": "சீரமைப்பு அமர்வைத் தொடங்குங்கள்" },

  // Philosophy
  "about_tag": { "en": "Our Core Doctrine", "si": "අපගේ මූලික ධර්මය", "ta": "எங்கள் முக்கிய கோட்பாடு" },
  "about_title": { "en": "Hybrid Intelligence: Where Wisdom Meets Speed", "si": "දෙමුහුන් බුද්ධිය: ප්‍රඥාව සහ වේගය හමුවන තැන", "ta": "கலப்பின நுண்ணறிவு: ஞானமும் வேகமும் சந்திக்கும் இடம்" },
  "about_desc1": { "en": "Traditional consulting is broken—bloated cohorts charging excessive fees for slow slide decks. We believe the future belongs to the lean, hybrid operator.", "si": "සාම්ප්‍රදායික උපදේශනය අක්‍රිය වී ඇත—මන්දගාමී වාර්තා සඳහා විශාල ගාස්තු අය කෙරේ. අනාගතය අයිති දෙමුහුන් ක්‍රියාකරුවන්ට බව අපි විශ්වාස කරමු.", "ta": "பாரம்பரிய ஆலோசனை முறை பயனற்றது—மெதுவான திட்ட அறிக்கைகளுக்கு அதிக கட்டணம் வசூலிக்கப்படுகிறது. எதிர்காலம் சுறுசுறுப்பான, கலப்பின ஆலோசனைக்கே உரியது என நம்புகிறோம்." },
  "about_desc2": { "en": "Nexora integrates deep human executive guidance with automated technical frameworks to deliver strategic execution in hours, not weeks.", "si": "Nexora විසින් ගැඹුරු මානව විධායක මඟපෙන්වීම සහ ස්වයංක්‍රීය තාක්ෂණික රාමු ඒකාබද්ධ කර සති කිහිපයකින් නොව පැය කිහිපයකින් උපායමාර්ගික ක්‍රියාත්මක කිරීම් ලබා දෙයි.", "ta": "நெக்ஸோரா ஆழமான மனித நிர்வாக வழிகாட்டலை தன்னாட்சி தொழில்நுட்ப கட்டமைப்புகளுடன் ஒருங்கிணைத்து வாரங்களுக்கு பதிலாக சில மணிநேரங்களில் உத்திசார் தீர்வுகளை வழங்குகிறது." },
  "about_badge1": { "en": "AI-Augmented Workflows", "si": "AI-බලගැන්වූ කාර්ය ප්‍රවාහ", "ta": "ஏஐ மேம்படுத்தப்பட்ட பணிப்பாய்வுகள்" },
  "about_badge2": { "en": "Human-Guided Advisory", "si": "මානව මඟපෙන්වීම සහිත උපදේශනය", "ta": "மனித வழிகாட்டுதல் ஆலோசனை" },

  // Philosophy comparison panel
  "compare_title": { "en": "Comparative Matrix", "si": "සසඳන අනුකෘතිය", "ta": "ஒப்பீட்டு அணி" },
  "compare_tab_trad": { "en": "Traditional", "si": "සාම්ප්‍රදායික", "ta": "பாரம்பரியம்" },
  "compare_tab_nexora": { "en": "Nexora Paradigm", "si": "Nexora ක්‍රමවේදය", "ta": "நெக்ஸோரா மாதிரி" },

  // Traditional Panel
  "trad_desc": { "en": "Slow turnaround times, fragmented tools, and high labor costs lead to diminished outcomes.", "si": "මන්දගාමී කාලය, විසිරුණු මෙවලම් සහ අධික ශ්‍රම පිරිවැය අඩු ප්‍රතිලාභ වලට හේතු වේ.", "ta": "மெதுவான தீர்வுகள், சிதறிய கருவிகள் மற்றும் அதிக தொழிலாளர் செலவுகள் குறைவான பலன்களையே தரும்." },
  "trad_metric1": { "en": "Delivery Speed", "si": "බෙදා හැරීමේ වේගය", "ta": "வழங்குதல் வேகம்" },
  "trad_metric1_val": { "en": "3 to 5 Weeks", "si": "සති 3 සිට 5 දක්වා", "ta": "3 முதல் 5 வாரங்கள்" },
  "trad_metric2": { "en": "Operational Costs", "si": "මෙහෙයුම් පිරිවැය", "ta": "செயல்பாட்டு செலவுகள்" },
  "trad_metric2_val": { "en": "$10,000+ Base Fee", "si": "$10,000+ මූලික ගාස්තුව", "ta": "$10,000+ அடிப்படை கட்டணம்" },
  "trad_metric3": { "en": "Strategy Personalization", "si": "උපායමාර්ගික පුද්ගලීකරණය", "ta": "உத்தி தனிப்பயனாக்கம்" },
  "trad_metric3_val": { "en": "Standard Templates", "si": "සම්මත ආකෘති", "ta": "நிலையான வார்ப்புருக்கள்" },
  "trad_warning": { "en": "⚠️ Siloed operations, heavy manual revisions, and dependency on static industry datasets.", "si": "⚠️ හුදකලා මෙහෙයුම්, අතින් සිදු කරන සංශෝධන සහ ස්ථාවර දත්ත මත රඳා පැවතීම.", "ta": "⚠️ தனிமைப்படுத்தப்பட்ட செயல்பாடுகள், கடினமான கையேடு திருத்தங்கள் மற்றும் நிலையான தரவுச் சார்பு." },

  // Nexora Panel
  "nexora_desc": { "en": "Leveraging proprietary AI tooling alongside direct mentorship for lightning-fast implementation.", "si": "අකුණු වේගයෙන් ක්‍රියාත්මක කිරීම සඳහා සෘජු උපදේශනය සමඟ අපගේම AI මෙවලම් භාවිත කිරීම.", "ta": "மின்னல் வேக தீர்வுகளுக்கு நேரடி வழிகாட்டுதலுடன் காப்புரிமை பெற்ற ஏஐ கருவிகளை பயன்படுத்துதல்." },
  "nexora_metric1": { "en": "Delivery Speed", "si": "බෙදා හැරීමේ වේගය", "ta": "வழங்குதல் வேகம்" },
  "nexora_metric1_val": { "en": "24 to 48 Hours", "si": "පැය 24 සිට 48 දක්වා", "ta": "24 முதல் 48 மணிநேரம்" },
  "nexora_metric2": { "en": "Operational Efficiency", "si": "මෙහෙයුම් කාර්යක්ෂමතාව", "ta": "செயல்பாட்டு திறன்" },
  "nexora_metric2_val": { "en": "10x Output Boost", "si": "10 ගුණයක ප්‍රතිදාන වර්ධනයක්", "ta": "10 மடங்கு வெளியீடு அதிகரிப்பு" },
  "nexora_metric3": { "en": "Strategy Personalization", "si": "උපායමාර්ගික පුද්ගලීකරණය", "ta": "உத்தி தனிப்பயனாக்கம்" },
  "nexora_metric3_val": { "en": "Deep Neural Context Integration", "si": "ගැඹුරු ස්නායුක සන්දර්භ ඒකාබද්ධතාවය", "ta": "ஆழமான நரம்பியல் சூழல் ஒருங்கிணைப்பு" },
  "nexora_info": { "en": "Dynamic knowledge base integration, real-time metrics tracking, and tailored executive positioning templates.", "si": "ගතික දැනුම් පද්ධති ඒකාබද්ධතාවය, තත්‍ය කාලීන දත්ත ලුහුබැඳීම සහ සකස් කළ විධායක ආකෘති.", "ta": "மாறும் அறிவுத் தள ஒருங்கிணைப்பு, நிகழ்நேர அளவீட்டு கண்காணிப்பு மற்றும் வடிவமைக்கப்பட்ட வார்ப்புருக்கள்." },

  // Contact
  "contact_tag": { "en": "Get in Touch", "si": "සම්බන්ධ වන්න", "ta": "தொடர்பு கொள்ள" },
  "contact_title": { "en": "Let's Build the Future", "si": "අපි අනාගතය ගොඩනඟමු", "ta": "எதிர்காலத்தை உருவாக்குவோம்" },
  "contact_subtitle": { "en": "Have specific regulatory questions, or ready to overhaul your personal brand portfolio? Drop us a line.", "si": "විශේෂිත නියාමන ප්‍රශ්න තිබේද, නැතහොත් ඔබේ පුද්ගලික සන්නාමය වැඩිදියුණු කිරීමට සූදානම්ද? අපට පණිවිඩයක් එවන්න.", "ta": "குறிப்பிட்ட இணக்கக் கேள்விகள் உள்ளதா அல்லது உங்கள் தனிப்பட்ட பிராண்டை மேம்படுத்த தயாரா? எங்களை தொடர்பு கொள்ளவும்." },
  "contact_email_lbl": { "en": "Direct Communication", "si": "සෘජු සන්නිවේදනය", "ta": "நேரடி தொடர்பு" },
  "contact_phone_lbl": { "en": "Secure Line", "si": "ආරක්ෂිත දුරකථන අංකය", "ta": "பாதுகாப்பான தொலைபேசி" },
  "contact_hubs_lbl": { "en": "Operational Hubs", "si": "මෙහෙයුම් මධ්‍යස්ථාන", "ta": "செயல்பாட்டு மையங்கள்" },
  "contact_form_name_lbl": { "en": "Full Name", "si": "සම්පූර්ණ නම", "ta": "முழு பெயர்" },
  "contact_form_email_lbl": { "en": "Email Address", "si": "විද්‍යුත් තැපැල් ලිපිනය", "ta": "மின்னஞ்சல் முகவரி" },
  "contact_form_msg_lbl": { "en": "Message Description", "si": "පණිවිඩයේ විස්තරය", "ta": "செய்தி விளக்கம்" },
  "contact_form_name_plh": { "en": "e.g. Marcus Aurelius", "si": "උදා: නිමල් සිල්වා", "ta": "எ.கா. நிமல் செல்வா" },
  "contact_form_email_plh": { "en": "name@company.com", "si": "name@company.com", "ta": "name@company.com" },
  "contact_form_msg_plh": { "en": "Provide a brief summary of your enterprise requirements...", "si": "ඔබේ ව්‍යාපාරික අවශ්‍යතා පිළිබඳ කෙටි සාරාංශයක් ලබා දෙන්න...", "ta": "உங்கள் வணிக தேவைகள் பற்றிய சுருக்கத்தை வழங்கவும்..." },
  "contact_form_btn": { "en": "Send Secure Message", "si": "ආරක්ෂිත පණිවිඩය යවන්න", "ta": "பாதுகாப்பான செய்தியை அனுப்பு" },
  "contact_success_text": { "en": "Message transmitted successfully. An associate will connect with you via secure channel shortly.", "si": "පණිවිඩය සාර්ථකව යවන ලදී. අපගේ නියෝජිතයෙකු ළඟදීම ඔබ හා සම්බන්ධ වනු ඇත.", "ta": "செய்தி வெற்றிகரமாக அனுப்பப்பட்டது. எங்கள் பிரதிநிதி விரைவில் உங்களை தொடர்பு கொள்வார்." },

  // Footer
  "footer_desc": { "en": "Empowering smarter careers with hybrid human-AI advisory.", "si": "දෙමුහුන් මානව-AI උපදේශනය සමඟින් වඩාත් බුද්ධිමත් වෘත්තීය මාවත් බලගැන්වීම.", "ta": "கலப்பின மனித-ஏஐ ஆலோசனையுடன் சிறந்த தொழில்களை மேம்படுத்துதல்." },
  "footer_dir_services": { "en": "Services Directory", "si": "සේවා නාමාවලිය", "ta": "சேவைகள் அடைவு" },
  "footer_dir_philosophy": { "en": "Strategic Philosophy", "si": "උපායමාර්ගික දර්ශනය", "ta": "மூலோபாய தத்துவம்" },
  "footer_dir_contact": { "en": "Contact Hub", "si": "සම්බන්ධතා මධ්‍යස්ථානය", "ta": "தொடர்பு மையம்" },
  "footer_dir_wizard": { "en": "Scheduler Wizard", "si": "කාලසටහන් උපකරණය", "ta": "அட்டவணை வழிகாட்டி" },
  "footer_legal": { "en": "© 2026 Nexora Group Inc. All dimensions of intelligence protected.", "si": "© 2026 Nexora සමූහය. බුද්ධිමය හිමිකම් ඇවිරිණි.", "ta": "© 2026 நெக்ஸோரா குழுமம். அனைத்து அறிவுசார் உரிமைகளும் பாதுகாக்கப்பட்டவை." },
  "footer_privacy": { "en": "Privacy Policy", "si": "රහස්‍යතා ප්‍රතිපත්තිය", "ta": "தனியுரிமைக் கொள்கை" },
  "footer_terms": { "en": "Terms of Advisory", "si": "උපදේශන නියමයන්", "ta": "ஆலோசனை விதிமுறைகள்" },
  "footer_risk": { "en": "Risk Disclosures", "si": "අවදානම් අනාවරණ", "ta": "இடர் வெளிப்பாடுகள்" },

  // Wizard Modal
  "modal_title": { "en": "Consultation Strategy Wizard", "si": "උපදේශන ක්‍රමෝපාය උපකරණය", "ta": "ஆலோசனை உத்தி வழிகாட்டி" },
  "step1_title": { "en": "Identify Focus Advisory Field", "si": "අදාළ උපදේශන ක්ෂේත්‍රය තෝරන්න", "ta": "பொருத்தமான ஆலோசனைத் துறையைத் தேர்வு செய்க" },
  "step1_desc": { "en": "Select the core service domain requiring strategic alignment.", "si": "උපායමාර්ගික ගැලපීමක් අවශ්‍ය ප්‍රධාන සේවා වසම තෝරන්න.", "ta": "உத்திசார் சீரமைப்பு தேவைப்படும் முக்கிய சேவை டொமைனைத் தேர்ந்தெடுக்கவும்." },

  "step2_title": { "en": "Configure Advisory Timeline", "si": "උපදේශන කාලසටහන සකසන්න", "ta": "ஆலோசனை அட்டவணையை உள்ளமைக்கவும்" },
  "step2_desc": { "en": "Select a suitable window on the virtual board calendar.", "si": "අතථ්‍ය දින දර්ශනයෙන් සුදුසු වේලාවක් තෝරන්න.", "ta": "மெய்நிகர் காலெண்டரிலிருந்து பொருத்தமான நேரத்தைத் தேர்ந்தெடுக்கவும்." },
  "slot_status": { "en": "Available", "si": "තිබේ", "ta": "கிடைக்கும்" },

  "step3_title": { "en": "Corporate Demographics", "si": "ආයතනික විස්තර", "ta": "நிறுவன விவரங்கள்" },
  "step3_desc": { "en": "Provide relevant background context to maximize briefing efficacy.", "si": "සැලසුම් සැසිය වඩාත් ඵලදායී කිරීමට පසුබිම් විස්තර සපයන්න.", "ta": "ஆலோசனை அமர்வை மிகவும் பயனுள்ளதாக்க பின்னணி விவரங்களை வழங்கவும்." },
  "wizard_name_lbl": { "en": "Full Name", "si": "සම්පූර්ණ නම", "ta": "முழு பெயர்" },
  "wizard_email_lbl": { "en": "Email Address", "si": "විද්‍යුත් තැපැල් ලිපිනය", "ta": "மின்னஞ்சல் முகவரி" },
  "wizard_role_lbl": { "en": "Current Organization Role", "si": "වත්මන් ආයතනික තනතුර", "ta": "தற்போதைய நிறுவன பதவி" },

  "step4_title": { "en": "Strategy Briefing Reserved", "si": "උපායමාර්ගික උපදේශනය වෙන්කරන ලදී", "ta": "உத்திசார் ஆலோசனை முன்பதிவு செய்யப்பட்டது" },
  "step4_desc": { "en": "An algorithm verification invite and custom brief draft has been issued to your email.", "si": "සම්මුඛ සාකච්ඡා ආරාධනයක් සහ කෙටුම්පතක් ඔබේ විද්‍යුත් තැපෑලට යවා ඇත.", "ta": "ஆலோசனை அழைப்பு மற்றும் உத்தேச அறிக்கை உங்கள் மின்னஞ்சலுக்கு அனுப்பப்பட்டுள்ளது." },

  "wizard_success_format": { "en": "Virtual Boardroom (Zoom link sent)", "si": "අතථ්‍ය රැස්වීම් කාමරය (Zoom සබැඳිය එවනු ලැබේ)", "ta": "மெய்நிகர் சந்திப்பு அறை (Zoom இணைப்பு அனுப்பப்படும்)" },
  "wizard_success_btn": { "en": "Initialize Dashboard", "si": "උපකරණ පුවරුව අරඹන්න", "ta": "டாஷ்போர்டைத் தொடங்கவும்" },

  // Wizard buttons
  "wizard_btn_prev": { "en": "Back", "si": "පසුපසට", "ta": "பின்னால்" },
  "wizard_btn_next": { "en": "Continue", "si": "ඉදිරියට", "ta": "தொடரவும்" },
  "wizard_btn_submit": { "en": "Finalize Booking", "si": "වෙන්කිරීම තහවුරු කරන්න", "ta": "முன்பதிவை உறுதி செய்க" }
};

function initLanguageSelector() {
  const dropdownTrigger = document.querySelector('.lang-selector');
  const langOptions = document.querySelectorAll('.lang-option');

  if (!dropdownTrigger) return;

  // Toggle dropdown on click for mobile/tablets
  dropdownTrigger.addEventListener('click', (e) => {
    // If click target is the menu button itself, toggle dropdown visibility
    if (e.target.closest('.lang-trigger-btn')) {
      const menu = dropdownTrigger.querySelector('.lang-dropdown');
      if (menu) menu.classList.toggle('show');
    }
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!dropdownTrigger.contains(e.target)) {
      const menu = dropdownTrigger.querySelector('.lang-dropdown');
      if (menu) menu.classList.remove('show');
    }
  });

  // Bind change events
  langOptions.forEach(option => {
    option.addEventListener('click', (e) => {
      e.stopPropagation();
      const lang = option.getAttribute('data-lang-code');
      switchLanguage(lang);

      const menu = dropdownTrigger.querySelector('.lang-dropdown');
      if (menu) menu.classList.remove('show');
    });
  });

  // Initialize language state
  const savedLang = localStorage.getItem('nexora_lang') || 'en';
  switchLanguage(savedLang);
}

function switchLanguage(lang) {
  localStorage.setItem('nexora_lang', lang);
  document.documentElement.lang = lang;

  // Highlight active language
  document.querySelectorAll('.lang-option').forEach(opt => {
    if (opt.getAttribute('data-lang-code') === lang) {
      opt.classList.add('active');
    } else {
      opt.classList.remove('active');
    }
  });

  // Update navbar visual label representation
  const labels = { 'en': 'EN', 'si': 'සිංහල', 'ta': 'தமிழ்' };
  const labelEl = document.querySelector('.active-lang-label');
  if (labelEl) {
    labelEl.textContent = labels[lang] || 'EN';
  }

  // Iterate over nodes and swap values
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (TRANSLATIONS[key] && TRANSLATIONS[key][lang]) {
      // Check input elements for placeholders
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = TRANSLATIONS[key][lang];
      } else {
        el.innerHTML = TRANSLATIONS[key][lang];
      }
    }
  });
}
