/**
 * RCMotors — shared site script.
 * Global UI (header, reveal, counters, toasts, forms, compare, enquiry modal)
 * plus page renderers that activate only when their container exists.
 * Depends on: Bootstrap 5 bundle, assets/js/data.js (window.VR_DATA).
 */
(function () {
  'use strict';

  const DATA = window.VR_DATA;
  const COMPARE_KEY = 'vr_compare';
  const COMPARE_MAX = 3;
  const EMI_ANNUAL_RATE = 11.5; // indicative % p.a. used by the EMI calculator
  const PHONE_PATTERN = /^[6-9]\d{9}$/;

  /* ---------- Helpers ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const param = (name) => new URLSearchParams(window.location.search).get(name);
  const price = (n) => DATA.formatPrice(n);
  const findProduct = (id) => DATA.products.find((p) => p.id === id);
  const maxNumber = (str) => Math.max(0, ...(String(str).match(/\d+(\.\d+)?/g) || ['0']).map(Number));
  const formatDate = (iso) => new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const stars = (rating) => {
    let html = '';
    for (let i = 1; i <= 5; i++) html += `<i class="bi bi-star${rating >= i ? '-fill' : rating >= i - 0.5 ? '-half' : ''}"></i>`;
    return html;
  };
  const storage = {
    get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch (e) { return fallback; } },
    set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage unavailable (private mode) */ } }
  };

  /* ---------- Toasts ---------- */
  function showToast(message, type = 'success') {
    let container = $('#toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container position-fixed top-0 end-0 p-3';
      document.body.appendChild(container);
    }
    const icon = type === 'success' ? 'bi-check-circle-fill text-success' : type === 'warning' ? 'bi-exclamation-triangle-fill text-warning' : 'bi-info-circle-fill text-primary';
    const el = document.createElement('div');
    el.className = 'toast vr-toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.innerHTML = `<div class="toast-body"><i class="bi ${icon}"></i><span class="flex-grow-1">${esc(message)}</span><button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button></div>`;
    container.appendChild(el);
    const toast = new bootstrap.Toast(el, { delay: 4000 });
    el.addEventListener('hidden.bs.toast', () => el.remove());
    toast.show();
  }

  /* ---------- Header, back-to-top, footer year ---------- */
  function initChrome() {
    document.documentElement.classList.add('js');
    const header = $('.vr-header');
    const backToTop = $('.back-to-top');
    const onScroll = () => {
      const y = window.scrollY;
      header?.classList.toggle('scrolled', y > 10);
      backToTop?.classList.toggle('show', y > 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

    // Close the mobile offcanvas when an in-page link is chosen.
    $$('#mainNav a.nav-link:not(.dropdown-toggle), #mainNav .dropdown-item').forEach((a) => {
      a.addEventListener('click', () => {
        const oc = bootstrap.Offcanvas.getInstance($('#mainNav'));
        if (oc) oc.hide();
      });
    });
  }

  /* ---------- Scroll reveal & counters ---------- */
  function initReveal(root = document) {
    const items = $$('[data-reveal]:not(.revealed)', root);
    if (!('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('revealed')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('revealed'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el) => io.observe(el));
  }

  function animateCount(el) {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    const format = (v) => v.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = format(target); return; }
    const duration = 1800;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = format(target * eased);
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function initCounters() {
    const items = $$('[data-count]');
    if (!('IntersectionObserver' in window)) { items.forEach(animateCount); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { animateCount(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.4 });
    items.forEach((el) => io.observe(el));
  }

  /* ---------- Forms ---------- */
  function populateProductSelects() {
    $$('select[data-product-options]').forEach((select) => {
      const groups = { 'e-rickshaw': 'E-Rickshaws', 'e-bike': 'E-Bikes & Scooters' };
      Object.entries(groups).forEach(([cat, label]) => {
        const og = document.createElement('optgroup');
        og.label = label;
        DATA.products.filter((p) => p.category === cat).forEach((p) => {
          const o = document.createElement('option');
          o.value = p.id;
          o.textContent = `${p.name} — ${p.type}`;
          og.appendChild(o);
        });
        select.appendChild(og);
      });
      const preset = param(select.dataset.productOptions || 'model');
      if (preset && findProduct(preset)) select.value = preset;
    });
  }

  function validatePhone(input) {
    const digits = input.value.replace(/\D/g, '');
    input.setCustomValidity(digits && !PHONE_PATTERN.test(digits) ? 'Enter a valid 10-digit mobile number' : '');
  }

  function initForms() {
    // Earliest selectable date = tomorrow.
    $$('input[type="date"][data-min-tomorrow]').forEach((input) => {
      const d = new Date();
      d.setDate(d.getDate() + 1);
      input.min = d.toISOString().split('T')[0];
    });

    $$('input[type="tel"]').forEach((input) => {
      input.addEventListener('input', () => {
        input.value = input.value.replace(/[^\d]/g, '').slice(0, 10);
        validatePhone(input);
      });
    });

    $$('input[data-match]').forEach((input) => {
      input.addEventListener('input', () => {
        const other = $(input.dataset.match);
        input.setCustomValidity(other && input.value !== other.value ? 'Values do not match' : '');
      });
    });

    $$('form[data-vr-form]').forEach((form) => {
      form.setAttribute('novalidate', '');
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        $$('input[type="tel"]', form).forEach(validatePhone);
        if (!form.checkValidity()) {
          form.classList.add('was-validated');
          const firstInvalid = $(':invalid', form);
          firstInvalid?.focus();
          showToast('Please fix the highlighted fields and try again.', 'warning');
          return;
        }
        handleSubmission(form);
      });
    });
  }

  function handleSubmission(form) {
    const name = form.dataset.vrForm;
    const payload = Object.fromEntries(new FormData(form).entries());
    // Demo only: no backend. Keep a local record so the flow is testable.
    const log = storage.get('vr_submissions', []);
    log.push({ form: name, at: new Date().toISOString(), fields: Object.keys(payload) });
    storage.set('vr_submissions', log.slice(-20));

    const btn = $('[type="submit"]', form);
    const original = btn ? btn.innerHTML : '';
    if (btn) { btn.disabled = true; btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>Submitting…'; }

    window.setTimeout(() => {
      if (btn) { btn.disabled = false; btn.innerHTML = original; }
      form.reset();
      form.classList.remove('was-validated');
      const success = form.dataset.success ? $(form.dataset.success) : null;
      if (success) {
        form.classList.add('d-none');
        success.classList.add('show');
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        showToast(form.dataset.message || 'Thank you! Our team will contact you within 24 hours.');
      }
      const modalEl = form.closest('.modal');
      if (modalEl) bootstrap.Modal.getInstance(modalEl)?.hide();
    }, 900);
  }

  // "Submit another" buttons inside success panels.
  function initFormReset() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-form-reset]');
      if (!btn) return;
      const form = $(btn.dataset.formReset);
      btn.closest('.form-success')?.classList.remove('show');
      form?.classList.remove('d-none');
    });
  }

  /* ---------- Enquiry modal ---------- */
  function initEnquiry() {
    const modalEl = $('#enquiryModal');
    if (!modalEl) return;
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-enquire]');
      if (!trigger) return;
      e.preventDefault();
      const product = findProduct(trigger.dataset.enquire);
      const select = $('#enquiryProduct', modalEl);
      if (select && product) select.value = product.id;
      $('#enquiryModalLabel', modalEl).textContent = product ? `Enquire about ${product.name}` : 'Get a Quote';
      bootstrap.Modal.getOrCreateInstance(modalEl).show();
    });
  }

  /* ---------- Compare list ---------- */
  const compare = {
    list() { return storage.get(COMPARE_KEY, []).filter(findProduct); },
    save(ids) { storage.set(COMPARE_KEY, ids.slice(0, COMPARE_MAX)); this.render(); },
    toggle(id) {
      const ids = this.list();
      const idx = ids.indexOf(id);
      if (idx > -1) { ids.splice(idx, 1); showToast(`${findProduct(id).name} removed from compare.`, 'info'); }
      else if (ids.length >= COMPARE_MAX) { showToast(`You can compare up to ${COMPARE_MAX} products. Remove one to add another.`, 'warning'); return; }
      else { ids.push(id); showToast(`${findProduct(id).name} added to compare.`); }
      this.save(ids);
    },
    render() {
      const ids = this.list();
      $$('[data-compare-toggle]').forEach((btn) => {
        const on = ids.includes(btn.dataset.compareToggle);
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-pressed', String(on));
        btn.title = on ? 'Remove from compare' : 'Add to compare';
      });
      const bar = $('#compareBar');
      if (!bar) return;
      const onComparePage = !!$('#compareApp');
      bar.classList.toggle('show', ids.length > 0 && !onComparePage);
      $('.thumbs', bar).innerHTML = ids.map((id) => { const p = findProduct(id); return `<img src="${esc(p.colors[0].img)}" alt="${esc(p.name)}">`; }).join('');
      $('[data-compare-count]', bar).textContent = ids.length;
      $('[data-compare-link]', bar).href = `compare.html?ids=${ids.join(',')}`;
    }
  };

  function initCompare() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-compare-toggle]');
      if (btn) { e.preventDefault(); compare.toggle(btn.dataset.compareToggle); return; }
      if (e.target.closest('[data-compare-clear]')) { compare.save([]); }
    });
    compare.render();
  }

  /* ---------- Product cards ---------- */
  function productCard(p, delay = 0) {
    const s = p.specs;
    const isBike = p.category === 'e-bike';
    return `
    <div class="col-sm-6 col-lg-4" data-reveal style="--reveal-delay:${delay}s">
      <article class="product-card">
        <div class="product-media">
          <span class="product-badge">${esc(p.badge)}</span>
          <button type="button" class="compare-toggle" data-compare-toggle="${esc(p.id)}" aria-pressed="false" aria-label="Add ${esc(p.name)} to compare" title="Add to compare"><i class="bi bi-arrow-left-right"></i></button>
          <a href="product-details.html?id=${esc(p.id)}" aria-label="View ${esc(p.name)} details"><img src="${esc(p.colors[0].img)}" alt="RCMotors ${esc(p.name)} ${esc(p.type)}" loading="lazy" width="600" height="400"></a>
        </div>
        <div class="product-body">
          <span class="product-type">${esc(p.type)}</span>
          <h3><a href="product-details.html?id=${esc(p.id)}">${esc(p.name)}</a></h3>
          <div class="rating">${stars(p.rating)} <span class="ms-1">${p.rating} (${p.reviews} reviews)</span></div>
          <div class="spec-chips">
            <div class="spec-chip"><i class="bi bi-signpost-split"></i><strong>${maxNumber(s.range)} km</strong>Range</div>
            <div class="spec-chip"><i class="bi bi-speedometer2"></i><strong>${esc(s.topSpeed)}</strong>Top speed</div>
            <div class="spec-chip"><i class="bi ${isBike ? 'bi-lightning-charge' : 'bi-people'}"></i><strong>${isBike ? esc((s.motor.match(/[\d.]+\s?k?W/) || [s.motor])[0]) : esc(s.capacity.split(' ')[0] + (p.type === 'Cargo' ? ' kg' : '+1'))}</strong>${isBike ? 'Motor' : p.type === 'Cargo' ? 'Payload' : 'Seating'}</div>
          </div>
          <div class="price-row">
            <div class="price"><small>Starting ex-showroom</small>${price(p.price)}</div>
            <a href="product-details.html?id=${esc(p.id)}" class="link-arrow small">Details <i class="bi bi-arrow-right"></i></a>
          </div>
          <div class="product-actions">
            <a href="test-ride.html?model=${esc(p.id)}" class="btn btn-outline-vr">Test Ride</a>
            <button type="button" class="btn btn-vr" data-enquire="${esc(p.id)}">Enquire</button>
          </div>
        </div>
      </article>
    </div>`;
  }

  function renderGrid(grid, items) {
    grid.innerHTML = items.length
      ? items.map((p, i) => productCard(p, (i % 3) * 0.08)).join('')
      : '<div class="col-12"><div class="empty-state"><i class="bi bi-search"></i>No products match your filters. Try another option.</div></div>';
    compare.render();
    initReveal(grid);
  }

  /** Static grids: data-product-grid="e-rickshaw|e-bike|featured|related" */
  function initProductGrids() {
    $$('[data-product-grid]').forEach((grid) => {
      const mode = grid.dataset.productGrid;
      const limit = parseInt(grid.dataset.limit || '99', 10);
      let items = DATA.products;
      if (mode === 'featured') items = ['saarthi-plus', 'cargo-pro', 'zip-pro', 'urban-x', 'saarthi-max', 'zip-s'].map(findProduct);
      else if (mode !== 'all') items = items.filter((p) => p.category === mode);
      const filterWrap = grid.dataset.filters ? $(grid.dataset.filters) : null;
      if (!filterWrap) { renderGrid(grid, items.slice(0, limit)); return; }

      const state = { type: 'all', sort: 'popular' };
      const countEl = $('[data-result-count]', filterWrap);
      const setActiveChip = (chip) => $$('[data-filter]', filterWrap).forEach((c) => { c.classList.toggle('active', c === chip); c.setAttribute('aria-pressed', String(c === chip)); });
      // Deep link support, e.g. e-rickshaw.html?type=Cargo
      const presetChip = $$('[data-filter]', filterWrap).find((c) => c.dataset.filter === param('type'));
      if (presetChip) { state.type = presetChip.dataset.filter; setActiveChip(presetChip); }
      const apply = () => {
        let list = items.filter((p) => state.type === 'all' || p.type === state.type);
        const sorters = {
          popular: (a, b) => b.reviews - a.reviews,
          'price-asc': (a, b) => a.price - b.price,
          'price-desc': (a, b) => b.price - a.price,
          range: (a, b) => maxNumber(b.specs.range) - maxNumber(a.specs.range)
        };
        list = list.slice().sort(sorters[state.sort]);
        if (countEl) countEl.textContent = `${list.length} model${list.length === 1 ? '' : 's'}`;
        renderGrid(grid, list);
      };
      filterWrap.addEventListener('click', (e) => {
        const chip = e.target.closest('[data-filter]');
        if (!chip) return;
        setActiveChip(chip);
        state.type = chip.dataset.filter;
        apply();
      });
      $('[data-sort]', filterWrap)?.addEventListener('change', (e) => { state.sort = e.target.value; apply(); });
      apply();
    });
  }

  /* ---------- Product details ---------- */
  function initProductDetail() {
    const root = $('#productDetail');
    if (!root) return;
    const p = findProduct(param('id') || 'saarthi-plus');
    if (!p) {
      root.innerHTML = `<div class="empty-state py-5"><i class="bi bi-exclamation-circle"></i><h2 class="h4">Product not found</h2><p>The model you are looking for may have been renamed or discontinued.</p>
        <a href="e-rickshaw.html" class="btn btn-vr me-2">View E-Rickshaws</a><a href="e-bike.html" class="btn btn-outline-vr">View E-Bikes</a></div>`;
      return;
    }
    const s = p.specs;
    const listing = p.category === 'e-rickshaw' ? { href: 'e-rickshaw.html', label: 'E-Rickshaw' } : { href: 'e-bike.html', label: 'E-Bike' };
    document.title = `${p.name} ${p.type} — Price, Range & Specs | RCMotors`;
    $('meta[name="description"]')?.setAttribute('content', p.summary);
    const crumb = $('#detailCrumb');
    if (crumb) crumb.innerHTML = `<li class="breadcrumb-item"><a href="index.html">Home</a></li><li class="breadcrumb-item"><a href="${listing.href}">${listing.label}</a></li><li class="breadcrumb-item active" aria-current="page">${esc(p.name)}</li>`;
    const heroTitle = $('#detailTitle');
    if (heroTitle) heroTitle.textContent = `RCMotors ${p.name}`;
    const heroTag = $('#detailTagline');
    if (heroTag) heroTag.textContent = p.tagline;

    root.innerHTML = `
      <div class="row g-5 align-items-start">
        <div class="col-lg-6" data-reveal="left">
          <div class="detail-gallery">
            <span class="product-badge">${esc(p.badge)}</span>
            <img src="${esc(p.colors[0].img)}" alt="RCMotors ${esc(p.name)} in ${esc(p.colors[0].name)}" class="main-img" id="detailImg" width="600" height="400">
            <div class="thumbs-row" role="group" aria-label="Colour views">
              ${p.colors.map((c, i) => `<button type="button" class="${i === 0 ? 'active' : ''}" data-color-index="${i}" aria-label="Show ${esc(c.name)}"><img src="${esc(c.img)}" alt="" width="600" height="400"></button>`).join('')}
            </div>
          </div>
        </div>
        <div class="col-lg-6" data-reveal="right">
          <span class="eyebrow"><i class="bi bi-lightning-charge-fill"></i>${esc(p.type)} ${p.category === 'e-rickshaw' ? 'E-Rickshaw' : ''}</span>
          <h2 class="display-6 fw-bold mb-2">${esc(p.name)}</h2>
          <div class="rating mb-3">${stars(p.rating)} <span class="ms-1">${p.rating} / 5 · ${p.reviews} verified reviews</span></div>
          <p class="lead fs-6">${esc(p.summary)}</p>
          <div class="d-flex flex-wrap align-items-end gap-4 my-4">
            <div class="price fs-2"><small>Starting ex-showroom price*</small>${price(p.price)}</div>
            <div>
              <div class="small fw-semibold mb-2">Colour: <span id="colorName">${esc(p.colors[0].name)}</span></div>
              <div class="swatches" role="group" aria-label="Choose colour">
                ${p.colors.map((c, i) => `<button type="button" class="swatch ${i === 0 ? 'active' : ''}" style="background:${esc(c.hex)}" data-color-index="${i}" aria-label="${esc(c.name)}" title="${esc(c.name)}"></button>`).join('')}
              </div>
            </div>
          </div>
          <div class="key-specs mb-4">
            <div class="key-spec"><i class="bi bi-signpost-split"></i><div><span>Range</span><strong>${esc(s.range)}</strong></div></div>
            <div class="key-spec"><i class="bi bi-speedometer2"></i><div><span>Top speed</span><strong>${esc(s.topSpeed)}</strong></div></div>
            <div class="key-spec"><i class="bi bi-battery-charging"></i><div><span>Battery</span><strong>${esc(s.battery)}</strong></div></div>
            <div class="key-spec"><i class="bi bi-plug"></i><div><span>Charging</span><strong>${esc(s.chargingTime)}</strong></div></div>
          </div>
          <div class="d-flex flex-wrap gap-2">
            <button type="button" class="btn btn-vr btn-lg" data-enquire="${esc(p.id)}"><i class="bi bi-chat-dots me-2"></i>Enquire Now</button>
            <a href="test-ride.html?model=${esc(p.id)}" class="btn btn-outline-vr btn-lg"><i class="bi bi-calendar-check me-2"></i>Book Test Ride</a>
            <button type="button" class="btn btn-light btn-lg border" data-compare-toggle="${esc(p.id)}" aria-pressed="false"><i class="bi bi-arrow-left-right me-2"></i>Compare</button>
          </div>
          <p class="small text-muted mt-3 mb-0">*Indicative price. Final on-road price varies by state, subsidy eligibility, registration and insurance.</p>
        </div>
      </div>

      <div class="mt-5 pt-lg-4" data-reveal>
        <ul class="nav vr-tabs" role="tablist">
          <li class="nav-item" role="presentation"><button class="nav-link active" data-bs-toggle="tab" data-bs-target="#tab-overview" type="button" role="tab" aria-controls="tab-overview" aria-selected="true">Overview</button></li>
          <li class="nav-item" role="presentation"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#tab-specs" type="button" role="tab" aria-controls="tab-specs" aria-selected="false">Specifications</button></li>
          <li class="nav-item" role="presentation"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#tab-emi" type="button" role="tab" aria-controls="tab-emi" aria-selected="false">EMI Calculator</button></li>
        </ul>
        <div class="tab-content pt-4">
          <div class="tab-pane fade show active" id="tab-overview" role="tabpanel" tabindex="0">
            <div class="row g-4">
              <div class="col-lg-7"><h3 class="h4">About the ${esc(p.name)}</h3><p>${esc(p.description)}</p></div>
              <div class="col-lg-5"><h3 class="h4">Key features</h3><ul class="check-list">${p.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></div>
            </div>
          </div>
          <div class="tab-pane fade" id="tab-specs" role="tabpanel" tabindex="0">
            <div class="table-responsive rounded-3 border"><table class="table spec-table">
              <tbody>${Object.entries(DATA.SPEC_LABELS).map(([k, label]) => `<tr><th scope="row">${esc(label)}</th><td>${esc(s[k])}</td></tr>`).join('')}
              <tr><th scope="row">Available colours</th><td>${p.colors.map((c) => esc(c.name)).join(', ')}</td></tr></tbody>
            </table></div>
          </div>
          <div class="tab-pane fade" id="tab-emi" role="tabpanel" tabindex="0">
            <div class="row g-4 align-items-center">
              <div class="col-lg-7">
                <div class="emi-box">
                  <h3>Estimate your monthly EMI</h3>
                  <label for="emiDown" class="form-label text-white mt-3">Down payment: <span id="emiDownLabel"></span></label>
                  <input type="range" class="form-range" id="emiDown" min="10" max="50" step="5" value="20">
                  <label for="emiTenure" class="form-label text-white mt-3">Loan tenure</label>
                  <select class="form-select" id="emiTenure"><option value="12">12 months</option><option value="18">18 months</option><option value="24" selected>24 months</option><option value="36">36 months</option></select>
                  <div class="d-flex justify-content-between align-items-end mt-4 flex-wrap gap-2">
                    <div><small class="d-block">Estimated EMI</small><span class="emi-result" id="emiResult" aria-live="polite"></span><small> / month</small></div>
                    <small class="text-white-50">@ ${EMI_ANNUAL_RATE}% p.a. indicative</small>
                  </div>
                </div>
              </div>
              <div class="col-lg-5">
                <h3 class="h4">Easy finance options</h3>
                <p>We partner with leading banks and NBFCs to offer loans with minimal documentation, down payments from 10% and approvals in as little as 48 hours.</p>
                <a href="services.html#finance" class="link-arrow">Explore finance options <i class="bi bi-arrow-right"></i></a>
              </div>
            </div>
          </div>
        </div>
      </div>`;

    // Colour switching (thumbs + swatches stay in sync).
    const img = $('#detailImg');
    root.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-color-index]');
      if (!btn) return;
      const i = Number(btn.dataset.colorIndex);
      const c = p.colors[i];
      img.style.opacity = '0';
      window.setTimeout(() => { img.src = c.img; img.alt = `RCMotors ${p.name} in ${c.name}`; img.style.opacity = '1'; }, 150);
      $('#colorName').textContent = c.name;
      $$('[data-color-index]', root).forEach((b) => b.classList.toggle('active', Number(b.dataset.colorIndex) === i));
    });

    // EMI calculator
    const down = $('#emiDown');
    const tenure = $('#emiTenure');
    const updateEmi = () => {
      const downAmt = Math.round(p.price * Number(down.value) / 100);
      const principal = p.price - downAmt;
      const r = EMI_ANNUAL_RATE / 12 / 100;
      const n = Number(tenure.value);
      const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      $('#emiDownLabel').textContent = `${down.value}% (${price(downAmt)})`;
      $('#emiResult').textContent = price(Math.round(emi));
    };
    down.addEventListener('input', updateEmi);
    tenure.addEventListener('change', updateEmi);
    updateEmi();

    const related = $('#relatedGrid');
    if (related) renderGrid(related, DATA.products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 3));
    compare.render();
  }

  /* ---------- Compare page ---------- */
  function initComparePage() {
    const app = $('#compareApp');
    if (!app) return;
    const fromUrl = (param('ids') || '').split(',').filter(findProduct);
    let slots = (fromUrl.length ? fromUrl : compare.list());
    if (!slots.length) slots = ['saarthi-plus', 'saarthi-max'];
    slots = [...slots.slice(0, COMPARE_MAX)];
    while (slots.length < COMPARE_MAX) slots.push('');

    const options = (selected) => `<option value="">Select a product</option>` + ['e-rickshaw', 'e-bike'].map((cat) =>
      `<optgroup label="${cat === 'e-rickshaw' ? 'E-Rickshaws' : 'E-Bikes & Scooters'}">${DATA.products.filter((p) => p.category === cat).map((p) => `<option value="${p.id}" ${p.id === selected ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</optgroup>`).join('');

    const render = () => {
      const chosen = slots.map(findProduct);
      const highlight = $('#highlightDiff')?.checked;
      const head = chosen.map((p, i) => `
        <th scope="col" class="compare-head">
          <label class="visually-hidden" for="slot${i}">Product ${i + 1}</label>
          <select class="form-select form-select-sm mb-3" id="slot${i}" data-slot="${i}">${options(p ? p.id : '')}</select>
          ${p ? `<img src="${esc(p.colors[0].img)}" alt="RCMotors ${esc(p.name)}" width="600" height="400"><h3>${esc(p.name)}</h3><div class="product-type mb-2">${esc(p.type)}</div>
            <div class="price mb-3">${price(p.price)}</div>
            <div class="d-grid gap-2"><button type="button" class="btn btn-vr btn-sm" data-enquire="${esc(p.id)}">Enquire</button><a class="btn btn-outline-vr btn-sm" href="product-details.html?id=${esc(p.id)}">View Details</a></div>`
            : '<div class="empty-state py-4"><i class="bi bi-plus-circle"></i>Add a product</div>'}
        </th>`).join('');
      const rows = [['Category', (p) => (p.category === 'e-rickshaw' ? 'E-Rickshaw' : 'E-Bike / Scooter')], ['Rating', (p) => `${p.rating} / 5 (${p.reviews})`]]
        .concat(Object.entries(DATA.SPEC_LABELS).map(([k, label]) => [label, (p) => p.specs[k]]))
        .concat([['Colours', (p) => p.colors.map((c) => c.name).join(', ')]]);
      const body = rows.map(([label, fn]) => {
        const vals = chosen.map((p) => (p ? fn(p) : '—'));
        const filled = vals.filter((v, i) => chosen[i]);
        const differs = highlight && new Set(filled).size > 1;
        return `<tr class="${differs ? 'diff' : ''}"><th scope="row">${esc(label)}</th>${vals.map((v) => `<td>${esc(v)}</td>`).join('')}</tr>`;
      }).join('');
      $('#compareTable').innerHTML = `<thead><tr><th scope="col" class="align-bottom"><span class="h5 d-block mb-1">Compare models</span><span class="small text-muted fw-normal">Choose up to ${COMPARE_MAX} products</span></th>${head}</tr></thead><tbody>${body}</tbody>`;
      const ids = slots.filter(Boolean);
      compare.save(ids);
      history.replaceState(null, '', ids.length ? `compare.html?ids=${ids.join(',')}` : 'compare.html');
    };

    app.addEventListener('change', (e) => {
      const sel = e.target.closest('[data-slot]');
      if (sel) {
        const i = Number(sel.dataset.slot);
        if (sel.value && slots.includes(sel.value) && slots[i] !== sel.value) {
          showToast('That product is already in the comparison.', 'warning');
          sel.value = slots[i];
          return;
        }
        slots[i] = sel.value;
        render();
      }
      if (e.target.id === 'highlightDiff') render();
    });
    $('#compareReset')?.addEventListener('click', () => { slots = ['', '', '']; render(); });
    render();
  }

  /* ---------- Dealers ---------- */
  function dealerCard(d, delay) {
    const typeClass = d.type === 'Distributor' ? 'distributor' : d.type === 'Service Centre' ? 'service' : '';
    const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.address)}`;
    return `
    <div class="col-md-6 col-xl-4" data-reveal style="--reveal-delay:${delay}s">
      <article class="dealer-card">
        <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
          <h3>${esc(d.name)}</h3><span class="dealer-type ${typeClass}">${esc(d.type)}</span>
        </div>
        <div class="small text-muted"><i class="bi bi-geo-alt-fill text-primary"></i> ${esc(d.city)}, ${esc(d.state)}</div>
        <ul class="dealer-meta">
          <li><i class="bi bi-pin-map"></i><span>${esc(d.address)}</span></li>
          <li><i class="bi bi-telephone"></i><a href="tel:${esc(d.phone.replace(/\s/g, ''))}">${esc(d.phone)}</a></li>
          <li><i class="bi bi-envelope"></i><a href="mailto:${esc(d.email)}">${esc(d.email)}</a></li>
        </ul>
        <div class="mb-3">${d.services.map((s) => `<span class="tag">${esc(s)}</span>`).join('')}</div>
        <div class="d-flex gap-2 mt-auto">
          <a href="${maps}" target="_blank" rel="noopener" class="btn btn-outline-vr btn-sm flex-fill"><i class="bi bi-sign-turn-right me-1"></i>Directions</a>
          <a href="test-ride.html?dealer=${esc(d.id)}" class="btn btn-vr btn-sm flex-fill">Book Test Ride</a>
        </div>
      </article>
    </div>`;
  }

  function initDealers() {
    const app = $('#dealerApp');
    if (!app) return;
    const search = $('#dealerSearch');
    const stateSel = $('#dealerState');
    const grid = $('#dealerGrid');
    const count = $('#dealerCount');
    const states = [...new Set(DATA.dealers.map((d) => d.state))].sort();
    stateSel.insertAdjacentHTML('beforeend', states.map((s) => `<option value="${esc(s)}">${esc(s)}</option>`).join(''));
    // Deep links from the homepage finder: dealers.html?q=Lucknow or ?state=Bihar
    if (param('q')) search.value = param('q');
    if (states.includes(param('state'))) stateSel.value = param('state');
    let type = 'all';
    const apply = () => {
      const q = search.value.trim().toLowerCase();
      const list = DATA.dealers.filter((d) =>
        (type === 'all' || d.type === type) &&
        (!stateSel.value || d.state === stateSel.value) &&
        (!q || [d.name, d.city, d.state, d.address].join(' ').toLowerCase().includes(q)));
      count.textContent = `${list.length} location${list.length === 1 ? '' : 's'} found`;
      grid.innerHTML = list.length ? list.map((d, i) => dealerCard(d, (i % 3) * 0.06)).join('')
        : '<div class="col-12"><div class="empty-state"><i class="bi bi-geo"></i>No dealers found here yet. Call <a href="tel:+918373956021">+91 83739 56021</a> and we will connect you to the nearest partner.</div></div>';
      initReveal(grid);
    };
    search.addEventListener('input', apply);
    stateSel.addEventListener('change', apply);
    app.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-dealer-type]');
      if (!chip) return;
      type = chip.dataset.dealerType;
      $$('[data-dealer-type]', app).forEach((c) => { c.classList.toggle('active', c === chip); c.setAttribute('aria-pressed', String(c === chip)); });
      apply();
    });
    $('#dealerForm')?.addEventListener('submit', (e) => { e.preventDefault(); apply(); grid.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    apply();
  }

  function populateDealerSelects() {
    $$('select[data-dealer-options]').forEach((select) => {
      DATA.dealers.forEach((d) => {
        const o = document.createElement('option');
        o.value = d.id;
        o.textContent = `${d.name} — ${d.city}`;
        select.appendChild(o);
      });
      const preset = param('dealer');
      if (preset && DATA.dealers.some((d) => d.id === preset)) select.value = preset;
    });
  }

  /* ---------- Blog ---------- */
  function blogCard(b, delay) {
    return `
    <div class="col-md-6 col-lg-4" data-reveal style="--reveal-delay:${delay}s">
      <article class="blog-card">
        <a href="blog-post.html?id=${esc(b.id)}" class="media"><img src="${esc(b.image)}" alt="" loading="lazy" width="800" height="450"><span class="cat">${esc(b.category)}</span></a>
        <div class="body">
          <div class="blog-meta"><span><i class="bi bi-calendar3"></i>${formatDate(b.date)}</span><span><i class="bi bi-clock"></i>${b.readTime} min read</span></div>
          <h3><a href="blog-post.html?id=${esc(b.id)}">${esc(b.title)}</a></h3>
          <p>${esc(b.excerpt)}</p>
          <a href="blog-post.html?id=${esc(b.id)}" class="link-arrow">Read article <i class="bi bi-arrow-right"></i></a>
        </div>
      </article>
    </div>`;
  }

  function initBlogGrids() {
    $$('[data-blog-grid]').forEach((grid) => {
      const limit = parseInt(grid.dataset.limit || '99', 10);
      const filters = grid.dataset.filters ? $(grid.dataset.filters) : null;
      const sorted = DATA.blogs.slice().sort((a, b) => b.date.localeCompare(a.date));
      const draw = (list) => {
        grid.innerHTML = list.length ? list.slice(0, limit).map((b, i) => blogCard(b, (i % 3) * 0.08)).join('')
          : '<div class="col-12"><div class="empty-state"><i class="bi bi-journal-x"></i>No articles match your search.</div></div>';
        initReveal(grid);
      };
      if (!filters) { draw(sorted); return; }
      const cats = [...new Set(sorted.map((b) => b.category))];
      $('[data-chip-list]', filters).insertAdjacentHTML('beforeend', cats.map((c) => `<button type="button" class="chip" data-blog-cat="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join(''));
      let cat = 'all';
      const searchEl = $('[data-blog-search]', filters);
      const apply = () => {
        const q = (searchEl?.value || '').trim().toLowerCase();
        draw(sorted.filter((b) => (cat === 'all' || b.category === cat) && (!q || (b.title + ' ' + b.excerpt).toLowerCase().includes(q))));
      };
      filters.addEventListener('click', (e) => {
        const chip = e.target.closest('[data-blog-cat]');
        if (!chip) return;
        cat = chip.dataset.blogCat;
        $$('[data-blog-cat]', filters).forEach((c) => { c.classList.toggle('active', c === chip); c.setAttribute('aria-pressed', String(c === chip)); });
        apply();
      });
      searchEl?.addEventListener('input', apply);
      apply();
    });
  }

  function initBlogPost() {
    const root = $('#blogPost');
    if (!root) return;
    const sorted = DATA.blogs.slice().sort((a, b) => b.date.localeCompare(a.date));
    const b = DATA.blogs.find((x) => x.id === param('id')) || sorted[0];
    document.title = `${b.title} | RCMotors Blog`;
    $('meta[name="description"]')?.setAttribute('content', b.excerpt);
    $('#postTitle').textContent = b.title;
    $('#postCrumb').textContent = b.category;
    $('#postMeta').innerHTML = `<span><i class="bi bi-person"></i>${esc(b.author)}</span><span><i class="bi bi-calendar3"></i>${formatDate(b.date)}</span><span><i class="bi bi-clock"></i>${b.readTime} min read</span><span><i class="bi bi-tag"></i>${esc(b.category)}</span>`;
    const idx = sorted.indexOf(b);
    const prev = sorted[idx + 1];
    const next = sorted[idx - 1];
    const shareUrl = encodeURIComponent(window.location.href);
    root.innerHTML = `
      <figure class="article-cover"><img src="${esc(b.image)}" alt="${esc(b.title)}" width="800" height="450"></figure>
      <div class="article-body">${b.content}</div>
      <hr class="my-5">
      <div class="d-flex flex-wrap justify-content-between align-items-center gap-3">
        <div class="d-flex align-items-center gap-2"><strong class="me-1">Share:</strong>
          <a class="btn btn-light btn-icon border" href="https://www.facebook.com/sharer/sharer.php?u=${shareUrl}" target="_blank" rel="noopener" aria-label="Share on Facebook"><i class="bi bi-facebook"></i></a>
          <a class="btn btn-light btn-icon border" href="https://twitter.com/intent/tweet?url=${shareUrl}&text=${encodeURIComponent(b.title)}" target="_blank" rel="noopener" aria-label="Share on X"><i class="bi bi-twitter-x"></i></a>
          <a class="btn btn-light btn-icon border" href="https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}" target="_blank" rel="noopener" aria-label="Share on LinkedIn"><i class="bi bi-linkedin"></i></a>
          <a class="btn btn-light btn-icon border" href="https://wa.me/?text=${encodeURIComponent(b.title + ' ')}${shareUrl}" target="_blank" rel="noopener" aria-label="Share on WhatsApp"><i class="bi bi-whatsapp"></i></a>
        </div>
        <a href="blog.html" class="link-arrow"><i class="bi bi-arrow-left"></i> All articles</a>
      </div>
      <div class="row g-3 mt-4">
        ${prev ? `<div class="col-sm-6"><a class="vr-card d-block p-3" href="blog-post.html?id=${esc(prev.id)}"><small class="text-muted"><i class="bi bi-arrow-left"></i> Previous</small><div class="fw-semibold text-dark">${esc(prev.title)}</div></a></div>` : '<div class="col-sm-6"></div>'}
        ${next ? `<div class="col-sm-6 text-sm-end"><a class="vr-card d-block p-3" href="blog-post.html?id=${esc(next.id)}"><small class="text-muted">Next <i class="bi bi-arrow-right"></i></small><div class="fw-semibold text-dark">${esc(next.title)}</div></a></div>` : ''}
      </div>`;
    const recent = $('#recentPosts');
    if (recent) {
      recent.innerHTML = sorted.filter((x) => x.id !== b.id).slice(0, 4).map((x) => `
        <div class="recent-post"><img src="${esc(x.image)}" alt="" width="800" height="450"><div><a href="blog-post.html?id=${esc(x.id)}">${esc(x.title)}</a><small>${formatDate(x.date)}</small></div></div>`).join('');
    }
    const cats = $('#postCategories');
    if (cats) {
      const counts = DATA.blogs.reduce((acc, x) => { acc[x.category] = (acc[x.category] || 0) + 1; return acc; }, {});
      cats.innerHTML = Object.entries(counts).map(([c, n]) => `<li><a href="blog.html"><i class="bi bi-chevron-right"></i>${esc(c)} <span class="text-muted">(${n})</span></a></li>`).join('');
    }
  }

  /* ---------- FAQ search ---------- */
  function initFaq() {
    const input = $('#faqSearch');
    if (!input) return;
    const items = $$('.vr-accordion .accordion-item');
    const groups = $$('[data-faq-group]');
    const empty = $('#faqEmpty');
    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      items.forEach((item) => { item.hidden = !!q && !item.textContent.toLowerCase().includes(q); });
      groups.forEach((g) => { g.hidden = $$('.accordion-item', g).every((i) => i.hidden); });
      if (empty) empty.hidden = items.some((i) => !i.hidden);
    });
  }

  /* ---------- Boot ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    if (!DATA || typeof bootstrap === 'undefined') {
      console.warn('RCMotors: data.js or Bootstrap failed to load.');
      document.documentElement.classList.remove('js');
      return;
    }
    initChrome();
    populateProductSelects();
    populateDealerSelects();
    initForms();
    initFormReset();
    initEnquiry();
    initCompare();
    initProductGrids();
    initProductDetail();
    initComparePage();
    initDealers();
    initBlogGrids();
    initBlogPost();
    initFaq();
    initCounters();
    initReveal();
  });
})();
