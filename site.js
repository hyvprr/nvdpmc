/* NVD PMC — site.js */

const PMC = {
  phone: '+91 97302 66903',
  tel: 'tel:+919730266903',
  email: 'mailto:freelance.nvd@gmail.com',
  whatsapp: 'https://wa.me/919730266903',
  linkedin: 'https://www.linkedin.com/in/navedakram/',
  youtube: 'https://www.youtube.com/@NVDGROUP',
  nvdGroup: 'index.html', // link back to NVD Group main site
};

// ── SOCIAL ICON PATHS ──────────────────────────────────────────────────────
const SI = {
  wa: '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>',
  li: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  yt: '<path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>',
  mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
};

function soc(href, lbl, path) {
  return `<a href="${href}" target="_blank" rel="noopener" class="f-soc" aria-label="${lbl}"><svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">${path}</svg></a>`;
}

// ── NAV ─────────────────────────────────────────────────────────────────────
function buildNav(active) {
  const pages = [
    ['index.html', 'Home', 'home'],
    ['services.html', 'Services', 'services'],
    ['projects.html', 'Projects', 'projects'],
    ['about.html', 'About', 'about'],
    ['contact.html', 'Contact', 'contact'],
  ];
  const links = pages.map(([h, l, id]) =>
    `<li><a href="${h}"${id === active ? ' class="active"' : ''}>${l}</a></li>`
  ).join('');
  return `
<nav class="nav" id="pmcNav">
  <div class="nav-bar">
    <a href="index.html" class="nav-logo">
      <img src="img/nvd_pmc_logo_r1.png" alt="NVD PMC Logo" class="nav-logo-img" style="height: 48px; width: auto; max-height: 100%; object-fit: contain;"/>
    </a>
    <ul class="nav-links">${links}</ul>
    <div class="nav-right">
      <a href="${PMC.nvdGroup}" class="nav-group-link" target="_blank" rel="noopener">NVD Group ↗</a>
      <div class="nav-sep"></div>
      <a href="contact.html" class="nav-cta">Book Free Consultation</a>
    </div>
    <button class="nav-toggle" id="navToggle"><span></span><span></span><span></span></button>
  </div>
</nav>
<div class="mobile-nav" id="mobileNav">
  ${pages.map(([h, l]) => `<a href="${h}">${l}</a>`).join('')}
  <a href="contact.html" class="mobile-cta">Book Free Consultation</a>
</div>`;
}

// ── FOOTER ───────────────────────────────────────────────────────────────────
function buildFooter() {
  const yr = new Date().getFullYear();
  return `
<footer class="footer">
  <div class="wrap">
    <div class="footer-top">
      <div>
        <img src="img/nvd_pmc_logo_r1.png" alt="NVD PMC Logo" class="f-logo" style="height: 52px; width: auto; object-fit: contain;"/>
        <span class="f-tag" style="margin-top: 0.5rem;">Project Management &amp; Consultants</span>
        <p class="f-desc">International project management consultancy headquartered in Amravati, Maharashtra — delivering precision, control and certainty on projects across India, UAE and Saudi Arabia.</p>
        <div class="f-socials">
          ${soc(PMC.whatsapp, 'WhatsApp', SI.wa)}
          ${soc(PMC.linkedin, 'LinkedIn', SI.li)}
          ${soc(PMC.youtube, 'YouTube', SI.yt)}
          ${soc(PMC.email, 'Email', SI.mail)}
        </div>
      </div>
      <div class="footer-col">
        <div class="f-col-h">Services</div>
        <ul>
          <li><a href="services.html">Project Management</a></li>
          <li><a href="services.html#planning">Planning &amp; Scheduling</a></li>
          <li><a href="services.html#cost">Cost Control</a></li>
          <li><a href="services.html#feasibility">Feasibility Studies</a></li>
          <li><a href="services.html#value">Value Engineering</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <div class="f-col-h">Company</div>
        <ul>
          <li><a href="about.html">About NVD PMC</a></li>
          <li><a href="projects.html">International Projects</a></li>
          <li><a href="contact.html">Contact</a></li>
          <li><a href="${PMC.nvdGroup}" target="_blank" rel="noopener">NVD Group ↗</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <div class="f-col-h">Contact</div>
        <address>
          186, AMC 50/91, Frezarpura<br/>
          Amravati, Maharashtra — 444602<br/>
          India<br/><br/>
          <a href="${PMC.email}">freelance.nvd@gmail.com</a><br/>
          <a href="${PMC.tel}">${PMC.phone}</a>
        </address>
      </div>
    </div>
    <div class="f-bottom">
      <p>© ${yr} NVD Project Management &amp; Consultants. A division of NVD Group.</p>
      <a href="${PMC.nvdGroup}" class="f-back-link">← Back to NVD Group</a>
    </div>
  </div>
</footer>
<a href="contact.html" class="consult-fab">
  <div class="fab-dot"></div>
  <span>Book Free Consultation</span>
</a>`;
}

// ── INIT ─────────────────────────────────────────────────────────────────────
function initPage(active) {
  document.body.insertAdjacentHTML('afterbegin', buildNav(active));
  document.body.insertAdjacentHTML('beforeend', buildFooter());

  // Nav scroll
  const nav = document.getElementById('pmcNav');
  const onScroll = () => nav.classList.toggle('solid', scrollY > 60);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile toggle
  const tog = document.getElementById('navToggle');
  const mob = document.getElementById('mobileNav');
  tog.addEventListener('click', () => {
    const o = mob.classList.toggle('open');
    tog.classList.toggle('open', o);
    document.body.style.overflow = o ? 'hidden' : '';
  });
  mob.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mob.classList.remove('open'); tog.classList.remove('open');
    document.body.style.overflow = '';
  }));

  // Scroll reveal
  const obs = new IntersectionObserver(en => {
    en.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); obs.unobserve(e.target); } });
  }, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

  // Counters
  document.querySelectorAll('[data-count]').forEach(el => {
    const co = new IntersectionObserver(en => {
      en.forEach(e => {
        if (!e.isIntersecting) return;
        const t = +el.dataset.count, s = el.dataset.suffix || '', d = 2000, s0 = performance.now();
        const tick = n => {
          const p = Math.min((n - s0) / d, 1);
          el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * t) + s;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        co.unobserve(el);
      });
    }, { threshold: 0.5 });
    co.observe(el);
  });

  // Spotlight cards
  document.querySelectorAll('.spotlight').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
}
