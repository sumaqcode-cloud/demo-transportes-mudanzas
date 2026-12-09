/**
 * Catalog JS - 19 Transporte / Mudanzas / Delivery Template
 */

document.addEventListener('DOMContentLoaded', () => {
    if (!window.siteConfig) return;
    renderCategories();
    renderProducts('all');
    renderPromotions();
    initFilters();
});

const config = window.siteConfig;

const WHATSAPP_ICON = `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>`;

function escapeHtml(value) {
    return String(value || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/* Placeholder local en SVG: evita depender de servicios externos cuando aún no hay fotos */
function placeholder(label, width, height) {
    const w = width || 600;
    const h = height || 500;
    const cx = w / 2;
    const cy = h / 2 - 28;
    const text = escapeHtml(label || 'Transporte y Mudanzas');
    const scale = Math.min(w, h) / 500;

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
        <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#1b2a42"/>
                <stop offset="1" stop-color="#3f5c8a"/>
            </linearGradient>
            <linearGradient id="box" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#f9a84d"/>
                <stop offset="1" stop-color="#f28c28"/>
            </linearGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="url(#bg)"/>
        <g stroke="#ffffff" stroke-opacity="0.06" stroke-width="1">
            <path d="M0 ${h * 0.72} H${w}"/>
            <path d="M${w * 0.16} 0 V${h * 0.72}"/>
            <path d="M${w * 0.52} 0 V${h * 0.72}"/>
            <path d="M${w * 0.84} 0 V${h * 0.72}"/>
        </g>
        <circle cx="${cx}" cy="${cy - 10}" r="${150 * scale}" fill="#ffffff" opacity="0.05"/>
        <g transform="translate(${cx},${cy}) scale(${scale})">
            <rect x="-116" y="-58" width="128" height="86" rx="8" fill="#ffffff" opacity="0.95"/>
            <rect x="-104" y="-46" width="104" height="20" rx="4" fill="#dbe6f5"/>
            <path d="M12 -58 h44 l26 34 v26 h-70 z" fill="url(#box)"/>
            <rect x="22" y="-46" width="30" height="24" rx="4" fill="#1b2a42" opacity="0.9"/>
            <rect x="-116" y="-16" width="188" height="12" fill="url(#box)"/>
            <circle cx="-74" cy="34" r="18" fill="#1b2a42"/>
            <circle cx="-74" cy="34" r="8" fill="#dbe6f5"/>
            <circle cx="58" cy="34" r="18" fill="#1b2a42"/>
            <circle cx="58" cy="34" r="8" fill="#dbe6f5"/>
        </g>
        <text x="50%" y="${h - 38}" text-anchor="middle" font-family="Inter, Arial, sans-serif"
              font-size="${Math.max(15, Math.round(w / 26))}" font-weight="700" fill="#ffffff">${text}</text>
        <text x="50%" y="${h - 18}" text-anchor="middle" font-family="Inter, Arial, sans-serif"
              font-size="${Math.max(10, Math.round(w / 54))}" fill="#f9a84d" letter-spacing="2">TRANSPORTE Y MUDANZAS</text>
    </svg>`;

    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg).replace(/'/g, '%27');
}

function bindImageFallbacks(root) {
    root.querySelectorAll('img[data-fallback]').forEach(img => {
        const applyFallback = () => {
            if (img.dataset.fallbackApplied) return;
            img.dataset.fallbackApplied = 'true';
            img.src = placeholder(img.dataset.fallback, 600, 500);
        };

        img.addEventListener('error', applyFallback, { once: true });
        if (img.complete && img.naturalWidth === 0) applyFallback();
    });
}

function renderCategories() {
    const container = document.getElementById('categories-list');
    if (!container || !config.categories) return;

    container.innerHTML = config.categories.map(cat => `
        <button class="category-card" type="button" data-filter="${cat.id}" aria-label="Ver servicios de ${escapeHtml(cat.name)}">
            <div class="category-img">
                <img src="${cat.image}" alt="${escapeHtml(cat.name)}" width="800" height="600" loading="lazy" decoding="async" data-fallback="${escapeHtml(cat.name)}">
            </div>
            <h3>${escapeHtml(cat.name)}</h3>
        </button>
    `).join('');

    bindImageFallbacks(container);

    container.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            applyFilter(card.dataset.filter);
            const services = document.getElementById('servicios');
            if (services) services.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
}

function renderProducts(filter) {
    const container = document.getElementById('products-list');
    if (!container || !config.products) return;

    const filtered = filter === 'all'
        ? config.products
        : config.products.filter(p => p.category === filter);

    if (filtered.length === 0) {
        container.innerHTML = '<p class="empty-state">No hay servicios disponibles en esta categoría.</p>';
        return;
    }

    container.innerHTML = filtered.map(prod => {
        const price = typeof prod.price === 'number'
            ? 'S/ ' + prod.price.toFixed(2)
            : (prod.price || 'Consultar');

        return `
        <article class="product-card">
            <div class="product-image">
                ${prod.featured ? '<span class="product-badge">Más solicitado</span>' : ''}
                <img src="${prod.image}" alt="${escapeHtml(prod.name)}" width="800" height="600" loading="lazy" decoding="async" data-fallback="${escapeHtml(prod.name)}">
            </div>
            <div class="product-body">
                <span class="product-cat">${escapeHtml(getCategoryName(prod.category))}</span>
                <h3>${escapeHtml(prod.name)}</h3>
                <p class="product-desc">${escapeHtml(prod.description)}</p>
                <div class="product-footer">
                    <span class="product-price">${escapeHtml(price)}</span>
                    <a href="#" class="btn-buy-ws" data-whatsapp="product" title="Cotizar por WhatsApp" aria-label="Cotizar ${escapeHtml(prod.name)} por WhatsApp">
                        ${WHATSAPP_ICON}
                    </a>
                </div>
            </div>
        </article>`;
    }).join('');

    bindImageFallbacks(container);
    initProductWhatsAppLinks();
}

function renderPromotions() {
    const container = document.getElementById('promos-list');
    if (!container) return;

    if (!config.promotions || config.promotions.length === 0) {
        const section = container.closest('.promos-section');
        if (section) section.style.display = 'none';
        return;
    }

    container.innerHTML = config.promotions.map(promo => `
        <article class="promo-card">
            <div class="promo-image">
                <img src="${promo.image}" alt="${escapeHtml(promo.title)}" width="1000" height="750" loading="lazy" decoding="async" data-fallback="${escapeHtml(promo.title)}">
            </div>
            <div class="promo-content">
                <span class="promo-tag">Promoción especial</span>
                <h3>${escapeHtml(promo.title)}</h3>
                <p>${escapeHtml(promo.description)}</p>
                ${promo.validUntil ? `<span class="promo-valid">${escapeHtml(promo.validUntil)}</span>` : ''}
                <a href="#" class="button button-primary" data-promo="${escapeHtml(promo.title)}">Aprovechar oferta</a>
            </div>
        </article>
    `).join('');

    bindImageFallbacks(container);

    container.querySelectorAll('[data-promo]').forEach(link => {
        const intro = (config.messages && config.messages.promo) || 'Hola, deseo aprovechar la promoción: ';
        const message = intro + link.dataset.promo;
        const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
        link.href = url;

        link.addEventListener('click', (e) => {
            e.preventDefault();
            window.open(url, '_blank', 'noopener');
        });
    });
}

function initFilters() {
    const filterContainer = document.querySelector('.filter-controls');
    if (!filterContainer) return;

    const activeCategories = [...new Set(config.products.map(p => p.category))];

    activeCategories.forEach(catId => {
        const cat = config.categories.find(c => c.id === catId);
        if (!cat) return;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'filter-btn';
        btn.dataset.filter = catId;
        btn.textContent = cat.name;
        btn.setAttribute('aria-pressed', 'false');
        filterContainer.appendChild(btn);
    });

    filterContainer.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
    });
}

function applyFilter(filter) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        const isActive = btn.dataset.filter === filter;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
    });
    renderProducts(filter);
}

function getCategoryName(id) {
    const cat = config.categories.find(c => c.id === id);
    return cat ? cat.name : id;
}

function initProductWhatsAppLinks() {
    const productLinks = document.querySelectorAll('.btn-buy-ws[data-whatsapp="product"]');
    productLinks.forEach(el => {
        const card = el.closest('.product-card');
        const productName = card ? card.querySelector('h3').textContent : '';
        const intro = (config.messages && config.messages.product) || 'Hola, deseo cotizar el servicio: ';
        const message = intro + productName;
        const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
        el.href = url;

        el.addEventListener('click', (e) => {
            e.preventDefault();
            window.open(url, '_blank', 'noopener');
        });
    });
}
