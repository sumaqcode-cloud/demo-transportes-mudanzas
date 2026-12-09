window.siteConfig = {
    businessName: 'TRANSPORTE MUDANZAS DELIVERY',
    tagline: 'Soluciones integrales.',

    phone: '51945625991',
    phoneDisplay: '+51 945 625 991',
    whatsapp: '51945625991',

    email: 'contacto@transportemudanzas.pe',
    address: 'Plaza de Armas, Arequipa',
    city: 'Arequipa, Perú',

    mapEmbedUrl: 'https://maps.google.com/maps?q=Plaza%20de%20Armas%2C%20Arequipa%2C%20Per%C3%BA&t=&z=16&ie=UTF8&iwloc=&output=embed',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Plaza+de+Armas%2C+Arequipa%2C+Per%C3%BA',

    schedule: [
        ['Lunes - Sábado', '8:00 a.m. - 8:00 p.m.'],
        ['Domingos y feriados', '9:00 a.m. - 5:00 p.m.']
    ],

    scheduleSummary: 'Lun - Sáb: 8 AM - 8 PM',

    social: {
        facebook: 'https://facebook.com/transportemudanzasdelivery',
        instagram: 'https://instagram.com/transportemudanzasdelivery',
        tiktok: 'https://tiktok.com/@transportemudanzasdelivery'
    },

    aboutText: 'En Transporte Mudanzas Delivery ofrecemos servicios integrales con la máxima seguridad y puntualidad para tu transporte y mudanzas, además de un servicio de delivery rápido y confiable.',
    footerText: 'Soluciones integrales para transporte, mudanzas y delivery con puntualidad y confiabilidad.',

    categories: [
        { id: 'mudanzas', name: 'Mudanzas', image: 'assets/images/categories/mudanzas.jpg' },
        { id: 'transporte', name: 'Transporte de Carga', image: 'assets/images/categories/transporte.jpg' },
        { id: 'delivery', name: 'Delivery Express', image: 'assets/images/categories/delivery.jpg' },
        { id: 'embalaje', name: 'Embalaje y Protección', image: 'assets/images/categories/embalaje.jpg' }
    ],

    products: [
        {
            name: 'Mudanza Residencial Integral',
            category: 'mudanzas',
            description: 'Casa completa: embalaje, carga, traslado y descarga con personal capacitado.',
            price: 'Desde S/ 350',
            image: 'assets/images/products/mudanza-residencial.jpg',
            featured: true
        },
        {
            name: 'Mudanza de Oficinas',
            category: 'mudanzas',
            description: 'Traslado planificado de mobiliario y equipos sin detener tu operación.',
            price: 'Desde S/ 500',
            image: 'assets/images/products/mudanza-oficina.jpg',
            featured: true
        },
        {
            name: 'Transporte de Carga Pesada',
            category: 'transporte',
            description: 'Camiones equipados para carga voluminosa a nivel local y regional.',
            price: 'Desde S/ 280',
            image: 'assets/images/products/carga-pesada.jpg',
            featured: true
        },
        {
            name: 'Transporte de Mercadería',
            category: 'transporte',
            description: 'Traslados programados para comercios, almacenes y distribuidores.',
            price: 'Desde S/ 180',
            image: 'assets/images/products/mercaderia.jpg',
            featured: false
        },
        {
            name: 'Delivery Express',
            category: 'delivery',
            description: 'Entregas urgentes el mismo día en toda la ciudad, con seguimiento.',
            price: 'Desde S/ 15',
            image: 'assets/images/products/delivery-express.jpg',
            featured: true
        },
        {
            name: 'Delivery Empresarial',
            category: 'delivery',
            description: 'Rutas fijas y gestión de envíos para tu negocio con tarifas preferenciales.',
            price: 'Desde S/ 250',
            image: 'assets/images/products/delivery-empresarial.jpg',
            featured: false
        },
        {
            name: 'Embalaje Profesional',
            category: 'embalaje',
            description: 'Materiales de protección y embalaje especial para objetos de valor.',
            price: 'Desde S/ 120',
            image: 'assets/images/products/embalaje.jpg',
            featured: false
        },
        {
            name: 'Carga y Descarga',
            category: 'embalaje',
            description: 'Personal experimentado para mover muebles, cajas y equipos pesados.',
            price: 'Desde S/ 90',
            image: 'assets/images/products/carga-descarga.jpg',
            featured: false
        }
    ],

    promotions: [
        {
            title: 'Mudanza Integral con 15% de descuento',
            description: 'Contrata tu mudanza residencial completa este mes e incluye embalaje básico sin costo.',
            image: 'assets/images/promotions/promo-mudanza.jpg',
            validUntil: 'Válido hasta fin de mes'
        },
        {
            title: 'Plan Delivery para Empresas',
            description: 'Optimiza tus envíos con rutas fijas, tarifas preferenciales y atención prioritaria.',
            image: 'assets/images/promotions/promo-delivery.jpg',
            validUntil: 'Cotiza tu plan mensual'
        }
    ],

    messages: {
        general: 'Hola, deseo información sobre sus servicios de transporte, mudanzas y delivery.',
        order: 'Hola, deseo solicitar una cotización para un servicio de transporte o mudanza.',
        product: 'Hola, deseo cotizar el servicio: ',
        promo: 'Hola, deseo aprovechar la promoción: '
    }
};
