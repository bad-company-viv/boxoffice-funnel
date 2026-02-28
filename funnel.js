/* ===== Boxoffice Space Funnel — Shared JS ===== */

/* ------- MULTI-STEP FORM (qualify.html) ------- */
(function () {
  const form = document.getElementById('funnel-form');
  if (!form) return;

  const steps      = Array.from(document.querySelectorAll('.form-step'));
  const progressFill = document.getElementById('progress-fill');
  const stepLabel    = document.getElementById('step-label');
  const stepName     = document.getElementById('step-name');
  const btnNext      = document.getElementById('btn-next');
  const btnBack      = document.getElementById('btn-back');
  const btnSubmit    = document.getElementById('btn-submit');

  const stepNames = ['Team Details', 'Service Needed', 'Location & Timeline', 'Your Details'];
  let currentStep = 0;

  function showStep(idx) {
    steps.forEach((s, i) => {
      s.classList.toggle('hidden', i !== idx);
      if (i === idx) s.classList.add('step-slide-in');
    });
    const pct = ((idx + 1) / steps.length) * 100;
    progressFill.style.width = pct + '%';
    stepLabel.textContent = `Step ${idx + 1} of ${steps.length}`;
    stepName.textContent  = stepNames[idx];

    // Back button visibility
    btnBack.classList.toggle('invisible', idx === 0);

    // Last step: show Submit, hide Next
    const isLast = idx === steps.length - 1;
    btnNext.classList.toggle('hidden', isLast);
    btnSubmit.classList.toggle('hidden', !isLast);
  }

  function validateStep(idx) {
    if (idx < steps.length - 1) return true; // Only validate last step (contact)
    const name    = document.getElementById('f-name');
    const phone   = document.getElementById('f-phone');
    const company = document.getElementById('f-company');
    let valid = true;

    [name, phone, company].forEach(el => {
      if (!el) return;
      if (!el.value.trim()) {
        el.classList.add('border-red-500', 'ring-1', 'ring-red-400');
        valid = false;
      } else {
        el.classList.remove('border-red-500', 'ring-1', 'ring-red-400');
      }
    });

    // Phone basic validation
    if (phone && phone.value.trim() && !/^[0-9+\s\-]{7,15}$/.test(phone.value.trim())) {
      phone.classList.add('border-red-500', 'ring-1', 'ring-red-400');
      valid = false;
    }

    return valid;
  }

  btnNext && btnNext.addEventListener('click', () => {
    if (currentStep < steps.length - 1) {
      currentStep++;
      showStep(currentStep);
    }
  });

  btnBack && btnBack.addEventListener('click', () => {
    if (currentStep > 0) {
      currentStep--;
      showStep(currentStep);
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateStep(currentStep)) return;

    // Collect form data
    const data = {
      teamSize : getChecked('team_size'),
      services : getCheckedMulti('service'),
      location : document.getElementById('f-location')?.value || '',
      timeline : document.getElementById('f-timeline')?.value || '',
      name     : document.getElementById('f-name')?.value.trim() || '',
      phone    : document.getElementById('f-phone')?.value.trim() || '',
      company  : document.getElementById('f-company')?.value.trim() || '',
      email    : document.getElementById('f-email')?.value.trim() || '',
      submittedAt: new Date().toISOString()
    };

    localStorage.setItem('boxoffice_lead', JSON.stringify(data));
    window.location.href = 'thankyou.html';
  });

  function getChecked(name) {
    const el = document.querySelector(`input[name="${name}"]:checked`);
    return el ? el.value : '';
  }

  function getCheckedMulti(name) {
    return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`)).map(e => e.value);
  }

  showStep(0);
})();


/* ------- THANK YOU PAGE (thankyou.html) ------- */
(function () {
  const waBtn = document.getElementById('wa-btn');
  if (!waBtn) return;

  const lead = JSON.parse(localStorage.getItem('boxoffice_lead') || '{}');
  const name    = lead.name    || 'there';
  const company = lead.company || '';
  const phone   = lead.phone   || '';
  const team    = lead.teamSize || '';
  const services = (lead.services || []).join(', ') || 'Not specified';

  // Fill personalized name on page
  const nameEl = document.getElementById('ty-name');
  if (nameEl) nameEl.textContent = name;

  // WhatsApp pre-fill
  const msg = encodeURIComponent(
    `Hi Boxoffice Space! I just filled out your workspace enquiry form.\n\n` +
    `Name: ${name}\nCompany: ${company}\nPhone: ${phone}\nTeam: ${team}\nInterested in: ${services}\n\nLooking forward to connecting!`
  );
  waBtn.href = `https://wa.me/919820012345?text=${msg}`;
})();


/* ------- MOBILE MENU TOGGLE (all pages) ------- */
(function () {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => menu.classList.toggle('open'));
})();


/* ------- BEFORE/AFTER SLIDER (index.html) ------- */
(function () {
  const slider = document.getElementById('ba-slider');
  if (!slider) return;

  const afterEl  = document.getElementById('ba-after');
  const handleEl = document.getElementById('ba-handle');
  let dragging = false;

  function setPos(x) {
    const rect = slider.getBoundingClientRect();
    let pct = Math.max(5, Math.min(95, ((x - rect.left) / rect.width) * 100));
    afterEl.style.width = pct + '%';
    handleEl.style.left = pct + '%';
  }

  handleEl.addEventListener('mousedown',  () => dragging = true);
  handleEl.addEventListener('touchstart', () => dragging = true, { passive: true });
  window.addEventListener('mouseup',  () => dragging = false);
  window.addEventListener('touchend', () => dragging = false);
  window.addEventListener('mousemove', e => { if (dragging) setPos(e.clientX); });
  window.addEventListener('touchmove', e => {
    if (dragging) setPos(e.touches[0].clientX);
  }, { passive: true });

  // Init at 50%
  setPos(slider.getBoundingClientRect().left + slider.offsetWidth / 2);
})();


/* ------- ANIMATED STAT COUNTERS (index.html) ------- */
(function () {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      const duration = 1600;
      const start    = performance.now();

      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased    = 1 - Math.pow(1 - progress, 3);
        el.textContent = prefix + Math.floor(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
})();
