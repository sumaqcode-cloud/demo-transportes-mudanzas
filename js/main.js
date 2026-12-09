/**
 * Main JS - 19 Transporte / Mudanzas / Delivery Template
 */

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    loadConfig();
    initMobileMenu();
    updateFooterYear();
    initWhatsAppLinks();
    initSocialLinks();
    initHeaderScroll();
}

function loadConfig() {
    const config = window.siteConfig;
    if (!config) return;

    document.querySelectorAll('[data-config]').forEach(el => {
        const key = el.getAttribute('data-config');
        if (config[key]) el.textContent = config[key];
    });

    document.querySelectorAll('[data-phone-link]').forEach(el => {
        el.href = `tel:${config.phone}`;
    });

    document.querySelectorAll('[data-email-link]').forEach(el => {
        el.href = `mailto:${config.email}`;
    });

    const scheduleList = document.getElementById('schedule-list');
    if (scheduleList && config.schedule) {
        scheduleList.innerHTML = config.schedule.map(item => `
            <li><span>${item[0]}</span><span>${item[1]}</span></li>
        `).join('');
    }

    const mapWrap = document.getElementById('map-wrap');
    if (mapWrap && config.mapEmbedUrl) {
        const mapLink = config.mapLink
            ? `<a class="map-link" href="${config.mapLink}" target="_blank" rel="noopener">Abrir en Google Maps</a>`
            : '';
        mapWrap.innerHTML = `<iframe src="${config.mapEmbedUrl}" title="Ubicación de ${config.businessName}" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>${mapLink}`;
    }

    const serviceSelect = document.getElementById('contact-service');
    if (serviceSelect && config.categories) {
        serviceSelect.innerHTML = '<option value="">Selecciona un servicio</option>' +
            config.categories.map(cat => `<option value="${cat.name}">${cat.name}</option>`).join('') +
            '<option value="Otro servicio">Otro servicio</option>';
    }
}

function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');
    const links = document.querySelectorAll('.main-nav a');

    if (!toggle || !nav) return;

    const closeMenu = () => {
        nav.classList.remove('active');
        document.body.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Abrir menú');
    };

    toggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('active');
        document.body.classList.toggle('menu-open', isOpen);
        toggle.setAttribute('aria-expanded', String(isOpen));
        toggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    });

    links.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav.classList.contains('active')) closeMenu();
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) closeMenu();
    });
}

function updateFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function initWhatsAppLinks() {
    const config = window.siteConfig;
    if (!config) return;

    document.querySelectorAll('[data-whatsapp]:not(.btn-buy-ws)').forEach(el => {
        const type = el.getAttribute('data-whatsapp');
        const message = (config.messages && config.messages[type]) || (config.messages && config.messages.general) || 'Hola, deseo más información.';
        const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
        el.href = url;

        el.addEventListener('click', (e) => {
            e.preventDefault();
            window.open(url, '_blank', 'noopener');
        });
    });
}

function initSocialLinks() {
    const config = window.siteConfig;
    if (!config || !config.social) return;

    document.querySelectorAll('[data-social]').forEach(el => {
        const key = el.getAttribute('data-social');
        if (config.social[key]) el.href = config.social[key];
    });
}

function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    const update = () => header.classList.toggle('is-scrolled', window.scrollY > 10);
    update();
    window.addEventListener('scroll', update, { passive: true });
}
