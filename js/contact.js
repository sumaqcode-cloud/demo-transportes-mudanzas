/**
 * Contact JS - 19 Transporte / Mudanzas / Delivery Template
 */
document.addEventListener('DOMContentLoaded', () => {
    initContactForm();
});

function initContactForm() {
    const form = document.getElementById('contact-form');
    const config = window.siteConfig;

    if (!form || !config) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const name = (formData.get('name') || '').toString().trim();
        const phone = (formData.get('phone') || '').toString().trim();
        const service = (formData.get('service') || '').toString().trim();
        const details = (formData.get('message') || '').toString().trim();

        const intro = (config.messages && config.messages.order) || 'Hola, deseo solicitar una cotización.';
        const message = [
            intro,
            '',
            '*Solicitud de Cotización:*',
            `- Cliente: ${name}`,
            phone ? `- Teléfono: ${phone}` : null,
            service ? `- Servicio: ${service}` : null,
            `- Detalle: ${details}`
        ].filter(line => line !== null).join('\n');

        const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;

        // Se abre de inmediato dentro del gesto del usuario para evitar el bloqueo de ventanas emergentes.
        window.open(url, '_blank', 'noopener');

        const submitBtn = form.querySelector('button[type="submit"]');
        const status = document.getElementById('form-status');
        if (status) {
            status.textContent = 'Abrimos WhatsApp con tu solicitud. Si no se abrió, revisa el bloqueo de ventanas emergentes.';
        }

        if (submitBtn) {
            const originalText = submitBtn.textContent;
            submitBtn.textContent = '¡Solicitud enviada!';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                if (status) status.textContent = '';
            }, 4000);
        }

        form.reset();
    });
}
