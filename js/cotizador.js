/**
 * Cotizador rápido de la portada: arma el mensaje y abre WhatsApp.
 */
(function () {
    var form = document.getElementById('quote');
    var cfg = window.siteConfig;
    if (!form || !cfg) return;

    var priceEl = form.querySelector('[data-quote-price]');

    function current() {
        return form.querySelector('input[name="what"]:checked');
    }

    function updatePrice() {
        var opt = current();
        if (opt && priceEl) priceEl.textContent = 'desde S/ ' + opt.getAttribute('data-from');
    }

    form.addEventListener('change', updatePrice);
    updatePrice();

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var opt = current();
        var from = form.elements.from.value.trim();
        var to = form.elements.to.value.trim();
        var date = form.elements.date.value;
        var fecha = '';
        if (date) {
            var p = date.split('-');
            fecha = p[2] + '/' + p[1] + '/' + p[0];
        }
        var lines = [
            'Hola, quiero cotizar un servicio.',
            '',
            '- Qué vamos a mover: ' + (opt ? opt.value : ''),
            from ? '- Desde: ' + from : null,
            to ? '- Hasta: ' + to : null,
            fecha ? '- Fecha aproximada: ' + fecha : null
        ].filter(function (l) { return l !== null; });
        var url = 'https://wa.me/' + cfg.whatsapp + '?text=' + encodeURIComponent(lines.join('\n'));
        window.open(url, '_blank', 'noopener');
    });
})();
