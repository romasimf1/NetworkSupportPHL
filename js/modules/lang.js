// Language Module - Локализация и переводы

// Translations object
const translations = {
    en: {
        // Navigation
        'nav-home': 'Home',
        'nav-services': 'Services',
        'nav-portfolio': 'Portfolio',
        'nav-booking': 'Book Now',
        'nav-contact': 'Contact',

        // Hero Section
        'hero-title': 'Professional Network Support in Philadelphia',
        'hero-subtitle': '10+ years of experience in IT services, computer repair, and network solutions',
        'hero-feature-1': 'WiFi Setup',
        'hero-feature-2': 'Computer Repair',
        'hero-feature-3': 'Network Solutions',
        'hero-btn-primary': 'Get Quote',
        'hero-btn-secondary': 'Our Services',

        // Services Section
        'services-title': 'Our Services',
        'services-subtitle': 'Comprehensive IT solutions for homes and businesses in Philadelphia',
        'service-router-title': 'Router & Network Setup',
        'service-router-desc': 'Professional installation and configuration of routers, switches, and network equipment',
        'service-wifi-title': 'WiFi Installation',
        'service-wifi-desc': 'Complete WiFi network setup, optimization, and troubleshooting for maximum coverage',
        'service-repair-title': 'Computer Repair',
        'service-repair-desc': 'Hardware repair, software troubleshooting, virus removal, and system optimization',
        'service-build-title': 'Custom PC Building',
        'service-build-desc': 'Build custom computers tailored to your specific needs and requirements',
        'service-website-title': 'Website Development',
        'service-website-desc': 'Create modern, responsive websites for your business or personal use',
        'service-domain-title': 'Domain & Hosting Setup',
        'service-domain-desc': 'Domain registration with GoDaddy, Cloudflare configuration, and hosting setup',
        'service-security-title': 'Security Camera Installation',
        'service-security-desc': 'Professional installation and setup of security camera systems',
        'service-consulting-title': 'IT Consulting',
        'service-consulting-desc': 'Expert advice on technology solutions, upgrades, and digital transformation',

        // Portfolio Section
        'portfolio-title': 'Our Work',
        'portfolio-subtitle': 'Recent projects and successful implementations',

        // Booking Section
        'booking-title': 'Book an Appointment',
        'booking-subtitle': 'Schedule your IT service appointment online',
        'booking-select-date': 'Select Date & Time',
        'booking-choose-time': 'Choose your preferred appointment time',
        'booking-available-times': 'Available Times',
        'booking-details': 'Appointment Details',
        'booking-name': 'Name',
        'booking-email': 'Email',
        'booking-phone': 'Phone',
        'booking-service': 'Service Type',
        'booking-message': 'Additional Notes',
        'booking-btn': 'Book Appointment',

        // Contact Section
        'contact-title': 'Get In Touch',
        'contact-subtitle': 'Ready to solve your IT challenges? Contact us today!',
        'contact-location': 'Location',
        'contact-location-desc': 'Philadelphia, PA & Remote Services',
        'contact-phone': 'Phone',
        'contact-hours': 'Hours',
        'contact-hours-desc': 'Mon-Sun: 9AM-9PM EST',
        'contact-response': 'Response Time',
        'contact-response-desc': 'Same day service available',
        'contact-name': 'Your Name',
        'contact-email': 'Email Address',
        'contact-phone-label': 'Phone Number',
        'contact-service': 'Select Service',
        'contact-message': 'Describe your needs...',
        'contact-btn': 'Send Message',

        // Footer
        'footer-about': 'Professional IT services in Philadelphia with 10+ years of experience',
        'footer-services': 'Services',
        'footer-contact': 'Contact',

        // Messages
        'lang-switched-en': 'Language switched to English',
        'lang-switched-ru': 'Язык переключен на русский',
        'contact-success': 'Thank you for your message! We will get back to you soon.',
        'contact-error': 'Sorry, there was an error sending your message. Please try again later.',
        'booking-success': 'Appointment booked successfully! We will confirm via email.',
        'booking-warning': 'Please select a date and time for your appointment.'
    },
    ru: {
        // Navigation
        'nav-home': 'Главная',
        'nav-services': 'Услуги',
        'nav-portfolio': 'Портфолио',
        'nav-booking': 'Записаться',
        'nav-contact': 'Контакты',

        // Hero Section
        'hero-title': 'Профессиональная сеть поддержки в Филадельфии',
        'hero-subtitle': '10+ лет опыта в IT услугах, ремонте компьютеров и сетевых решениях',
        'hero-feature-1': 'Настройка WiFi',
        'hero-feature-2': 'Ремонт компьютеров',
        'hero-feature-3': 'Сетевые решения',
        'hero-btn-primary': 'Получить консультацию',
        'hero-btn-secondary': 'Наши услуги',

        // Services Section
        'services-title': 'Наши услуги',
        'services-subtitle': 'Комплексные IT решения для дома и бизнеса в Филадельфии',
        'service-router-title': 'Настройка роутеров и сети',
        'service-router-desc': 'Профессиональная установка и настройка роутеров, коммутаторов и сетевого оборудования',
        'service-wifi-title': 'Установка WiFi',
        'service-wifi-desc': 'Полная настройка WiFi сети, оптимизация и устранение неисправностей для максимального покрытия',
        'service-repair-title': 'Ремонт компьютеров',
        'service-repair-desc': 'Ремонт оборудования, устранение программных сбоев, удаление вирусов и оптимизация системы',
        'service-build-title': 'Сборка компьютеров на заказ',
        'service-build-desc': 'Сборка индивидуальных компьютеров под ваши конкретные нужды и требования',
        'service-website-title': 'Разработка сайтов',
        'service-website-desc': 'Создание современных, адаптивных сайтов для вашего бизнеса или личного использования',
        'service-domain-title': 'Настройка доменов и хостинга',
        'service-domain-desc': 'Регистрация доменов с GoDaddy, настройка Cloudflare и установка хостинга',
        'service-security-title': 'Установка камер безопасности',
        'service-security-desc': 'Профессиональная установка и настройка систем камер безопасности',
        'service-consulting-title': 'IT консалтинг',
        'service-consulting-desc': 'Экспертные советы по технологическим решениям, обновлениям и цифровой трансформации',

        // Portfolio Section
        'portfolio-title': 'Наши работы',
        'portfolio-subtitle': 'Недавние проекты и успешные реализации',

        // Booking Section
        'booking-title': 'Записаться на прием',
        'booking-subtitle': 'Запланируйте вашу IT услугу онлайн',
        'booking-select-date': 'Выберите дату и время',
        'booking-choose-time': 'Выберите предпочтительное время приема',
        'booking-available-times': 'Доступное время',
        'booking-details': 'Детали приема',
        'booking-name': 'Имя',
        'booking-email': 'Email',
        'booking-phone': 'Телефон',
        'booking-service': 'Тип услуги',
        'booking-message': 'Дополнительные заметки',
        'booking-btn': 'Записаться на прием',

        // Contact Section
        'contact-title': 'Свяжитесь с нами',
        'contact-subtitle': 'Готовы решить ваши IT проблемы? Свяжитесь с нами сегодня!',
        'contact-location': 'Расположение',
        'contact-location-desc': 'Филадельфия, PA и удаленные услуги',
        'contact-phone': 'Телефон',
        'contact-hours': 'Часы работы',
        'contact-hours-desc': 'Пн-Вс: 9:00-21:00 EST',
        'contact-response': 'Время ответа',
        'contact-response-desc': 'Обслуживание в тот же день',
        'contact-name': 'Ваше имя',
        'contact-email': 'Адрес электронной почты',
        'contact-phone-label': 'Номер телефона',
        'contact-service': 'Выберите услугу',
        'contact-message': 'Опишите ваши потребности...',
        'contact-btn': 'Отправить сообщение',

        // Footer
        'footer-about': 'Профессиональные IT услуги в Филадельфии с опытом более 10 лет',
        'footer-services': 'Услуги',
        'footer-contact': 'Контакты',

        // Messages
        'lang-switched-en': 'Language switched to English',
        'lang-switched-ru': 'Язык переключен на русский',
        'contact-success': 'Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.',
        'contact-error': 'Извините, произошла ошибка при отправке сообщения. Пожалуйста, попробуйте еще раз.',
        'booking-success': 'Прием успешно записан! Мы подтвердим по электронной почте.',
        'booking-warning': 'Пожалуйста, выберите дату и время для вашего приема.'
    }
};

// Current language
let currentLanguage = 'en';

// Language Switcher
export function initLanguageSystem() {
    window.switchLanguage = function() {
        currentLanguage = currentLanguage === 'en' ? 'ru' : 'en';
        document.documentElement.lang = currentLanguage;

        // Update button text
        const langBtn = document.querySelector('.language-btn');
        if (langBtn) {
            langBtn.textContent = currentLanguage === 'en' ? 'RU' : 'EN';
        }

        // Update all text content
        updatePageContent();

        // Track language change in Google Analytics
        if (typeof gtag !== 'undefined') {
            trackLanguageChange(currentLanguage);
        }
    };
}

// Update page content based on current language
function updatePageContent() {
    // Update navigation
    updateElementText('a[href="#home"]', translations[currentLanguage]['nav-home']);
    updateElementText('a[href="#services"]', translations[currentLanguage]['nav-services']);
    updateElementText('a[href="#portfolio"]', translations[currentLanguage]['nav-portfolio']);
    updateElementText('a[href="#booking"]', translations[currentLanguage]['nav-booking']);
    updateElementText('a[href="#contact"]', translations[currentLanguage]['nav-contact']);

    // Update hero section
    updateElementText('.hero-title', translations[currentLanguage]['hero-title']);
    updateElementText('.hero-subtitle', translations[currentLanguage]['hero-subtitle']);

    const heroFeatures = document.querySelectorAll('.feature-item span');
    if (heroFeatures.length >= 3) {
        heroFeatures[0].textContent = translations[currentLanguage]['hero-feature-1'];
        heroFeatures[1].textContent = translations[currentLanguage]['hero-feature-2'];
        heroFeatures[2].textContent = translations[currentLanguage]['hero-feature-3'];
    }

    const heroBtns = document.querySelectorAll('.hero-buttons .btn');
    if (heroBtns.length >= 2) {
        heroBtns[0].textContent = translations[currentLanguage]['hero-btn-primary'];
        heroBtns[1].textContent = translations[currentLanguage]['hero-btn-secondary'];
    }

    // Update services section
    const servicesHeader = document.querySelector('#services .section-header');
    if (servicesHeader) {
        updateElementText(servicesHeader.querySelector('h2'), translations[currentLanguage]['services-title']);
        updateElementText(servicesHeader.querySelector('p'), translations[currentLanguage]['services-subtitle']);
    }

    // Update service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        const titles = [
            'service-router-title', 'service-wifi-title', 'service-repair-title', 'service-build-title',
            'service-website-title', 'service-domain-title', 'service-security-title', 'service-consulting-title'
        ];
        const descriptions = [
            'service-router-desc', 'service-wifi-desc', 'service-repair-desc', 'service-build-desc',
            'service-website-desc', 'service-domain-desc', 'service-security-desc', 'service-consulting-desc'
        ];

        if (index < titles.length) {
            updateElementText(card.querySelector('h3'), translations[currentLanguage][titles[index]]);
            updateElementText(card.querySelector('p'), translations[currentLanguage][descriptions[index]]);
        }
    });

    // Update portfolio section
    const portfolioHeader = document.querySelector('#portfolio .section-header');
    if (portfolioHeader) {
        updateElementText(portfolioHeader.querySelector('h2'), translations[currentLanguage]['portfolio-title']);
        updateElementText(portfolioHeader.querySelector('p'), translations[currentLanguage]['portfolio-subtitle']);
    }

    // Update booking section
    const bookingHeader = document.querySelector('#booking .section-header');
    if (bookingHeader) {
        updateElementText(bookingHeader.querySelector('h2'), translations[currentLanguage]['booking-title']);
        updateElementText(bookingHeader.querySelector('p'), translations[currentLanguage]['booking-subtitle']);
    }

    // Update contact section
    const contactHeader = document.querySelector('#contact .section-header');
    if (contactHeader) {
        updateElementText(contactHeader.querySelector('h2'), translations[currentLanguage]['contact-title']);
        updateElementText(contactHeader.querySelector('p'), translations[currentLanguage]['contact-subtitle']);
    }

    // Update footer
    const footerAbout = document.querySelector('.footer-section p');
    if (footerAbout) {
        footerAbout.textContent = translations[currentLanguage]['footer-about'];
    }

    const footerHeadings = document.querySelectorAll('.footer-section h4');
    footerHeadings.forEach(heading => {
        if (heading.textContent.includes('Services')) {
            heading.textContent = translations[currentLanguage]['footer-services'];
        } else if (heading.textContent.includes('Contact')) {
            heading.textContent = translations[currentLanguage]['footer-contact'];
        }
    });
}

function updateElementText(selector, text) {
    const element = typeof selector === 'string' ? document.querySelector(selector) : selector;
    if (element) {
        element.textContent = text;
    }
}

function trackLanguageChange(language) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'language_change', {
            'event_category': 'engagement',
            'event_label': language,
            'custom_dimension_1': language
        });
    }
}

// Export current language and translations for other modules
export { currentLanguage, translations };
