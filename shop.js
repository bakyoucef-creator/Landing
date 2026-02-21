/* ═══════════════════════════════════════════
   YOUZINELEGANCIA — shop.js
   ═══════════════════════════════════════════ */

'use strict';

/* ────────────────────────────────
   1. COUNTDOWN TIMER
──────────────────────────────── */
(function initCountdown() {
  // Set end time in localStorage so it persists on reload
  const KEY = 'yzg_countdown_end';
  const DURATION = 2 * 60 * 60 * 1000 + 34 * 60 * 1000 + 59 * 1000; // 2h 34m 59s

  let endTime = parseInt(localStorage.getItem(KEY), 10);
  if (!endTime || endTime <= Date.now()) {
    endTime = Date.now() + DURATION;
    localStorage.setItem(KEY, endTime);
  }

  const cdH = document.getElementById('cd-h');
  const cdM = document.getElementById('cd-m');
  const cdS = document.getElementById('cd-s');

  function pad(n) { return String(n).padStart(2, '0'); }

  function tick() {
    const diff = endTime - Date.now();
    if (diff <= 0) {
      cdH.textContent = '00'; cdM.textContent = '00'; cdS.textContent = '00';
      return;
    }
    const h = Math.floor(diff / 3_600_000);
    const m = Math.floor((diff % 3_600_000) / 60_000);
    const s = Math.floor((diff % 60_000) / 1000);
    cdH.textContent = pad(h);
    cdM.textContent = pad(m);
    cdS.textContent = pad(s);
  }

  tick();
  setInterval(tick, 1000);
})();

/* ────────────────────────────────
   2. PRODUCT GALLERY — Thumbnails
──────────────────────────────── */
(function initGallery() {
  const thumbs = document.querySelectorAll('.thumb');
  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      // When real images are added, swap mainImage src here
    });
  });
})();

/* ────────────────────────────────
   3. COLOR SWATCHES
──────────────────────────────── */
(function initColorSwatches() {
  const swatches = document.querySelectorAll('.swatch');
  const selectedColorEl = document.getElementById('selectedColor');
  const colorSelectEl = document.getElementById('colorSelect');
  const sideVariantEl = document.getElementById('sideVariant');

  swatches.forEach(sw => {
    sw.addEventListener('click', () => {
      swatches.forEach(s => s.classList.remove('active'));
      sw.classList.add('active');
      const color = sw.dataset.color;
      if (selectedColorEl) selectedColorEl.textContent = color;
      if (colorSelectEl) colorSelectEl.value = color;
      updateSideVariant();
    });
  });

  function updateSideVariant() {
    if (!sideVariantEl) return;
    const color = selectedColorEl ? selectedColorEl.textContent : '';
    const size = document.getElementById('selectedSize') ? document.getElementById('selectedSize').textContent : '';
    sideVariantEl.textContent = `${color} · ${size}`;
  }
  window._updateSideVariant = updateSideVariant;
})();

/* ────────────────────────────────
   4. SIZE BUTTONS
──────────────────────────────── */
(function initSizeBtns() {
  const sizeBtns = document.querySelectorAll('.size-btn');
  const selectedSizeEl = document.getElementById('selectedSize');
  const sizeSelectEl = document.getElementById('sizeSelect');

  sizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sizeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const size = btn.dataset.size;
      if (selectedSizeEl) selectedSizeEl.textContent = size;
      if (sizeSelectEl) sizeSelectEl.value = size;
      if (window._updateSideVariant) window._updateSideVariant();
    });
  });
})();

/* ────────────────────────────────
   5. QUANTITY CONTROL + LIVE TOTAL
──────────────────────────────── */
(function initQty() {
  const qtyInput = document.getElementById('qty');
  const minus = document.getElementById('qtyMinus');
  const plus = document.getElementById('qtyPlus');
  const summaryQty = document.getElementById('summaryQty');
  const summaryTotal = document.getElementById('summaryTotal');
  const UNIT_PRICE = 2999;

  function updateSummary(qty) {
    if (summaryQty) summaryQty.textContent = qty;
    if (summaryTotal) {
      const total = qty * UNIT_PRICE;
      summaryTotal.textContent = total.toLocaleString('fr-DZ') + ' DA';
    }
  }

  minus.addEventListener('click', () => {
    let v = parseInt(qtyInput.value, 10);
    if (v > 1) { v--; qtyInput.value = v; updateSummary(v); }
  });

  plus.addEventListener('click', () => {
    let v = parseInt(qtyInput.value, 10);
    if (v < 10) { v++; qtyInput.value = v; updateSummary(v); }
  });

  qtyInput.addEventListener('change', () => {
    let v = parseInt(qtyInput.value, 10);
    if (isNaN(v) || v < 1) v = 1;
    if (v > 10) v = 10;
    qtyInput.value = v;
    updateSummary(v);
  });
})();

/* ────────────────────────────────
   6. DELIVERY OPTIONS
──────────────────────────────── */
(function initDelivery() {
  const opts = document.querySelectorAll('.delivery-opt');
  opts.forEach(opt => {
    opt.addEventListener('click', () => {
      opts.forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      const radio = opt.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;
    });
  });
})();

/* ────────────────────────────────
   7. SYNC FORM DROPDOWNS → SWATCHES/BTNS
──────────────────────────────── */
(function syncFormToVariants() {
  const colorSelect = document.getElementById('colorSelect');
  const sizeSelect = document.getElementById('sizeSelect');

  if (colorSelect) {
    colorSelect.addEventListener('change', () => {
      const val = colorSelect.value;
      const sw = document.querySelector(`.swatch[data-color="${val}"]`);
      if (sw) {
        document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
        sw.classList.add('active');
        const el = document.getElementById('selectedColor');
        if (el) el.textContent = val;
        if (window._updateSideVariant) window._updateSideVariant();
      }
    });
  }

  if (sizeSelect) {
    sizeSelect.addEventListener('change', () => {
      const val = sizeSelect.value;
      const btn = document.querySelector(`.size-btn[data-size="${val}"]`);
      if (btn) {
        document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const el = document.getElementById('selectedSize');
        if (el) el.textContent = val;
        if (window._updateSideVariant) window._updateSideVariant();
      }
    });
  }
})();

/* ────────────────────────────────
   8. FORM VALIDATION & SUBMIT
──────────────────────────────── */
(function initForm() {
  const form = document.getElementById('orderForm');
  if (!form) return;

  const fields = {
    fullName: { el: document.getElementById('fullName'), errEl: document.getElementById('err-name'), validate: v => v.trim().length >= 3, msg: 'Veuillez entrer votre nom complet.' },
    phone:    { el: document.getElementById('phone'),    errEl: document.getElementById('err-phone'), validate: v => /^(0|\+213)[5-7]\d{8}$/.test(v.replace(/\s/g, '')), msg: 'Numéro invalide (ex: 0555 123 456).' },
    wilaya:   { el: document.getElementById('wilaya'),   errEl: document.getElementById('err-wilaya'), validate: v => v !== '', msg: 'Veuillez sélectionner votre wilaya.' },
    commune:  { el: document.getElementById('commune'),  errEl: document.getElementById('err-commune'), validate: v => v.trim().length >= 2, msg: 'Veuillez entrer votre commune.' },
  };

  // Real-time validation on blur
  Object.values(fields).forEach(({ el, errEl, validate, msg }) => {
    if (!el) return;
    el.addEventListener('blur', () => {
      if (!validate(el.value)) {
        el.classList.add('error');
        if (errEl) errEl.textContent = msg;
      } else {
        el.classList.remove('error');
        if (errEl) errEl.textContent = '';
      }
    });
    el.addEventListener('input', () => {
      if (validate(el.value)) {
        el.classList.remove('error');
        if (errEl) errEl.textContent = '';
      }
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Validate all fields
    let valid = true;
    Object.values(fields).forEach(({ el, errEl, validate, msg }) => {
      if (!el) return;
      if (!validate(el.value)) {
        el.classList.add('error');
        if (errEl) errEl.textContent = msg;
        valid = false;
      }
    });

    // Check color + size selects
    const colorSel = document.getElementById('colorSelect');
    const sizeSel = document.getElementById('sizeSelect');
    if (colorSel && !colorSel.value) { colorSel.classList.add('error'); valid = false; }
    if (sizeSel && !sizeSel.value) { sizeSel.classList.add('error'); valid = false; }

    if (!valid) {
      // Scroll to first error
      const firstErr = form.querySelector('.error');
      if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    // Simulate order submission
    const submitBtn = document.getElementById('submitBtn');
    const btnText = document.getElementById('btnText');
    const btnLoader = document.getElementById('btnLoader');
    submitBtn.disabled = true;
    if (btnText) btnText.classList.add('hidden');
    if (btnLoader) btnLoader.classList.remove('hidden');

    setTimeout(() => {
      submitBtn.disabled = false;
      if (btnText) btnText.classList.remove('hidden');
      if (btnLoader) btnLoader.classList.add('hidden');

      // Show success modal
      const name = document.getElementById('fullName').value.trim();
      const phone = document.getElementById('phone').value.trim();
      document.getElementById('modalName').textContent = name;
      document.getElementById('modalPhone').textContent = phone;
      document.getElementById('successModal').classList.remove('hidden');

      // Reset form
      form.reset();
      document.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
      Object.values(fields).forEach(({ errEl }) => { if (errEl) errEl.textContent = ''; });

      // Log order data (replace with real API call)
      const order = {
        name,
        phone,
        wilaya: document.getElementById('wilaya').value,
        commune: document.getElementById('commune').value,
        color: document.getElementById('colorSelect').value,
        size: document.getElementById('sizeSelect').value,
        qty: document.getElementById('qty').value,
        delivery: form.querySelector('input[name="delivery"]:checked')?.value,
        timestamp: new Date().toISOString(),
      };
      console.log('📦 Order received:', order);
      // TODO: replace with fetch('/api/order', { method: 'POST', body: JSON.stringify(order) })
    }, 1800);
  });
})();

/* ────────────────────────────────
   9. MODAL CLOSE
──────────────────────────────── */
(function initModal() {
  const modal = document.getElementById('successModal');
  const closeBtn = document.getElementById('modalClose');
  if (!modal || !closeBtn) return;

  closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
  });
})();

/* ────────────────────────────────
   10. SMOOTH SCROLL (CTA buttons)
──────────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href="#order"]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById('order');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();

/* ────────────────────────────────
   11. SCROLL REVEAL ANIMATION
──────────────────────────────── */
(function initScrollReveal() {
  const targets = document.querySelectorAll('.why-card, .review-card, .side-card');
  
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  targets.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`;
    observer.observe(el);
  });
})();
