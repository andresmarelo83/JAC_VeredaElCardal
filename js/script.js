// ========================================
// CONFIGURACIÓN GLOBAL Y VARIABLES
// ========================================
let currentLanguage = 'es';
let isScrolling = false;

// Traducciones
const translations = {
    es: {
        // Navbar
        'Inicio': 'Inicio',
        'Historia': 'Historia',
        'Productos': 'Productos',
        'Misión y Visión': 'Misión y Visión',
        'Proyectos': 'Proyectos',
        'Avisos': 'Avisos',
        'Convocatorias': 'Convocatorias',
        'Eventos': 'Eventos',
        'Galería': 'Galería',
        'Contacto': 'Contacto',
        
        // Sección Hero
        'Bienvenidos a la Vereda El Cardal': 'Bienvenidos a la Vereda El Cardal',
        'Unidos por nuestra vereda, construyendo futuro': 'Unidos por nuestra vereda, construyendo futuro',
        'Conoce Nuestra Historia': 'Conoce Nuestra Historia',
        
        // Sección Historia
        'Nuestra Historia': 'Nuestra Historia',
        '🌱 El Origen (1991) - Un Sueño de Comunidad': '🌱 El Origen (1991) - Un Sueño de Comunidad',
        '🏫 Los Primeros Logros - Escuela y Energía': '🏫 Los Primeros Logros - Escuela y Energía',
        '🤝 Trabajo Comunitario - Convites y Eventos': '🤝 Trabajo Comunitario - Convites y Eventos',
        '🛤️ Proyectos de Infraestructura - La Vía Soñada': '🛤️ Proyectos de Infraestructura - La Vía Soñada',
        '🌾 Una Vereda con Historia Productiva': '🌾 Una Vereda con Historia Productiva',
        '🌟 Presente y Futuro': '🌟 Presente y Futuro',
        'Fundadores destacados:': 'Fundadores destacados:',
        'Aún hoy, EPM mantiene disposición para retomarlo.': 'Aún hoy, EPM mantiene disposición para retomarlo.',
        'El compromiso es seguir sembrando comunidad y cosechando progreso.': 'El compromiso es seguir sembrando comunidad y cosechando progreso.',
        
        // Formulario
        'Nombre': 'Nombre',
        'Correo Electrónico': 'Correo Electrónico',
        'Mensaje': 'Mensaje',
        'Enviar Mensaje': 'Enviar Mensaje',
        
        // Footer
        '© 2025 JAC Vereda El Cardal. Todos los derechos reservados.': '© 2025 JAC Vereda El Cardal. Todos los derechos reservados.'
    },
    en: {
        // Navbar
        'Inicio': 'Home',
        'Historia': 'History',
        'Productos': 'Products',
        'Misión y Visión': 'Mission & Vision',
        'Proyectos': 'Projects',
        'Avisos': 'Notices',
        'Convocatorias': 'Calls',
        'Eventos': 'Events',
        'Galería': 'Gallery',
        'Contacto': 'Contact',
        
        // Sección Hero
        'Bienvenidos a la Vereda El Cardal': 'Welcome to El Cardal Village',
        'Unidos por nuestra vereda, construyendo futuro': 'United for our village, building the future',
        'Conoce Nuestra Historia': 'Learn Our History',
        
        // Sección Historia
        'Nuestra Historia': 'Our History',
        '🌱 El Origen (1991) - Un Sueño de Comunidad': '🌱 The Origin (1991) - A Community Dream',
        '🏫 Los Primeros Logros - Escuela y Energía': '🏫 First Achievements - School and Electricity',
        '🤝 Trabajo Comunitario - Convites y Eventos': '🤝 Community Work - Gatherings and Events',
        '🛤️ Proyectos de Infraestructura - La Vía Soñada': '🛤️ Infrastructure Projects - The Dreamed Road',
        '🌾 Una Vereda con Historia Productiva': '🌾 A Village with Productive History',
        '🌟 Presente y Futuro': '🌟 Present and Future',
        'Fundadores destacados:': 'Notable founders:',
        'Aún hoy, EPM mantiene disposición para retomarlo.': 'Even today, EPM maintains willingness to resume it.',
        'El compromiso es seguir sembrando comunidad y cosechando progreso.': 'The commitment is to continue sowing community and harvesting progress.',
        
        // Formulario
        'Nombre': 'Name',
        'Correo Electrónico': 'Email',
        'Mensaje': 'Message',
        'Enviar Mensaje': 'Send Message',
        
        // Footer
        '© 2025 JAC Vereda El Cardal. Todos los derechos reservados.': '© 2025 JAC El Cardal Village. All rights reserved.'
    }
};

// ========================================
// INICIALIZACIÓN
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

function initializeWebsite() {
    setupSmoothScrolling();
    setupNavbarScrollEffect();
    setupLanguageToggle();
    setupFormSubmission();
    setupGalleryModal();
    setupAnimations();
    setupResponsiveMenu();
    
    console.log('Website initialized successfully');
}

// ========================================
// SMOOTH SCROLLING
// ========================================
function setupSmoothScrolling() {
    // Seleccionar todos los enlaces de navegación
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Ajuste para navbar fijo
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Cerrar menú móvil si está abierto
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    const navbarToggler = document.querySelector('.navbar-toggler');
                    navbarToggler.click();
                }
            }
        });
    });
}

// ========================================
// EFECTOS DE SCROLL EN NAVBAR
// ========================================
function setupNavbarScrollEffect() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (!isScrolling) {
            window.requestAnimationFrame(function() {
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
                isScrolling = false;
            });
            isScrolling = true;
        }
    });
}

// ========================================
// CAMBIO DE IDIOMA
// ========================================
function setupLanguageToggle() {
    const langToggle = document.getElementById('langToggle');
    
    if (langToggle) {
        langToggle.addEventListener('click', function() {
            toggleLanguage();
        });
    }
}

function toggleLanguage() {
    currentLanguage = currentLanguage === 'es' ? 'en' : 'es';
    updateLanguageButton();
    updateContent();
}

function updateLanguageButton() {
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.innerHTML = `<i class="fas fa-globe"></i> ${currentLanguage.toUpperCase()}`;
    }
}

function updateContent() {
    // Actualizar todos los elementos con atributos data-es y data-en
    const elements = document.querySelectorAll('[data-es][data-en]');
    
    elements.forEach(element => {
        const content = currentLanguage === 'es' ? element.getAttribute('data-es') : element.getAttribute('data-en');
        
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            element.placeholder = content;
        } else {
            element.textContent = content;
        }
    });
    
    // Actualizar labels del formulario
    updateFormLabels();
}

function updateFormLabels() {
    const labels = {
        'nombre': currentLanguage === 'es' ? 'Nombre' : 'Name',
        'email': currentLanguage === 'es' ? 'Correo Electrónico' : 'Email',
        'mensaje': currentLanguage === 'es' ? 'Mensaje' : 'Message'
    };
    
    Object.keys(labels).forEach(id => {
        const label = document.querySelector(`label[for="${id}"]`);
        if (label) {
            label.textContent = labels[id];
        }
    });
}

// ========================================
// MANEJO DEL FORMULARIO DE CONTACTO
// ========================================
function setupFormSubmission() {
    const contactForm = document.querySelector('#contacto form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission(this);
        });
    }
}

function handleFormSubmission(form) {
    const formData = new FormData(form);
    const submitButton = form.querySelector('button[type="submit"]');
    
    // Mostrar estado de carga
    const originalText = submitButton.textContent;
    submitButton.textContent = currentLanguage === 'es' ? 'Enviando...' : 'Sending...';
    submitButton.disabled = true;
    
    // Simular envío del formulario (aquí conectarías con tu backend)
    setTimeout(() => {
        showNotification(
            currentLanguage === 'es' ? 'Mensaje enviado exitosamente' : 'Message sent successfully',
            'success'
        );
        
        form.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 2000);
}

// ========================================
// SISTEMA DE NOTIFICACIONES
// ========================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type === 'success' ? 'success' : 'info'} notification-toast`;
    notification.innerHTML = `
        <div class="d-flex align-items-center">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'} me-2"></i>
            <span>${message}</span>
            <button type="button" class="btn-close ms-auto" onclick="this.parentElement.parentElement.remove()"></button>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 1050;
        min-width: 300px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        border-radius: 8px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove después de 5 segundos
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// ========================================
// MODAL DE GALERÍA
// ========================================
function setupGalleryModal() {
    const galleryImages = document.querySelectorAll('.gallery-img');
    
    galleryImages.forEach(img => {
        img.addEventListener('click', function() {
            openImageModal(this.src, this.alt);
        });
    });
}

function openImageModal(src, alt) {
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <div class="image-modal-content">
            <span class="image-modal-close">&times;</span>
            <img src="${src}" alt="${alt}" class="modal-image">
            <div class="image-modal-caption">${alt}</div>
        </div>
    `;
    
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.9);
        z-index: 2000;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeIn 0.3s ease-out;
    `;
    
    const modalContent = modal.querySelector('.image-modal-content');
    modalContent.style.cssText = `
        position: relative;
        max-width: 90%;
        max-height: 90%;
        text-align: center;
    `;
    
    const modalImage = modal.querySelector('.modal-image');
    modalImage.style.cssText = `
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        border-radius: 8px;
    `;
    
    const closeButton = modal.querySelector('.image-modal-close');
    closeButton.style.cssText = `
        position: absolute;
        top: -40px;
        right: 0;
        color: white;
        font-size: 2rem;
        cursor: pointer;
        background: rgba(0,0,0,0.5);
        border-radius: 50%;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 0.3s ease;
    `;
    
    const caption = modal.querySelector('.image-modal-caption');
    caption.style.cssText = `
        color: white;
        margin-top: 15px;
        font-size: 1.1rem;
    `;
    
    document.body.appendChild(modal);
    
    // Cerrar modal
    closeButton.addEventListener('click', () => closeImageModal(modal));
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeImageModal(modal);
    });
    
    // Cerrar con ESC
    document.addEventListener('keydown', function escapeHandler(e) {
        if (e.key === 'Escape') {
            closeImageModal(modal);
            document.removeEventListener('keydown', escapeHandler);
        }
    });
}

function closeImageModal(modal) {
    modal.style.animation = 'fadeOut 0.3s ease-in';
    setTimeout(() => modal.remove(), 300);
}

// ========================================
// ANIMACIONES DE ENTRADA
// ========================================
function setupAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observar elementos que necesitan animación
    const animatedElements = document.querySelectorAll('.card, .section-title, .project-card');
    animatedElements.forEach(el => observer.observe(el));
}

// ========================================
// MENÚ RESPONSIVO
// ========================================
function setupResponsiveMenu() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        // Cerrar menú al hacer clic en un enlace
        const navLinks = navbarCollapse.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navbarCollapse.classList.contains('show')) {
                    navbarToggler.click();
                }
            });
        });
    }
}

// ========================================
// UTILIDADES ADICIONALES
// ========================================

// Función para detectar dispositivo móvil
function isMobile() {
    return window.innerWidth <= 768;
}

// Función para obtener la posición de scroll
function getScrollPosition() {
    return window.pageYOffset || document.documentElement.scrollTop;
}

// Función para ir al inicio de la página
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Mostrar/ocultar botón de "ir arriba" (opcional)
function setupScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.className = 'scroll-to-top-btn';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: var(--color-primary);
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        transition: all 0.3s ease;
        opacity: 0;
        visibility: hidden;
        z-index: 1000;
    `;
    
    document.body.appendChild(button);
    
    button.addEventListener('click', scrollToTop);
    
    window.addEventListener('scroll', () => {
        if (getScrollPosition() > 500) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
        }
    });
}

// ========================================
// ESTILOS DINÁMICOS CON CSS
// ========================================
function addDynamicStyles() {
    const styles = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
        
        .animate-in {
            animation: fadeInUp 0.6s ease-out;
        }
        
        .scroll-to-top-btn:hover {
            background: var(--color-secondary) !important;
            transform: translateY(-3px);
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = styles;
    document.head.appendChild(styleSheet);
}

// ========================================
// FUNCIONES DE DEBUGGING (DESARROLLO)
// ========================================
function logWebsiteInfo() {
    console.log('=== JAC El Cardal Website ===');
    console.log('Current Language:', currentLanguage);
    console.log('Viewport:', window.innerWidth + 'x' + window.innerHeight);
    console.log('Is Mobile:', isMobile());
    console.log('Scroll Position:', getScrollPosition());
}

// Inicializar estilos dinámicos y funciones adicionales
document.addEventListener('DOMContentLoaded', function() {
    addDynamicStyles();
    setupScrollToTopButton();
    
    // Log información en desarrollo
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        logWebsiteInfo();
        
        // Actualizar log al hacer scroll
        window.addEventListener('scroll', () => {
            if (getScrollPosition() % 500 === 0) {
                logWebsiteInfo();
            }
        });
    }
});

// ========================================
// MANEJO DE ERRORES GLOBALES
// ========================================
window.addEventListener('error', function(e) {
    console.error('Error en la página:', e.error);
    
    // En producción, podrías enviar este error a un servicio de logging
    if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
        // Enviar error a servicio de logging
        // logError(e.error);
    }
});

// Exportar funciones principales para uso externo
window.JACWebsite = {
    toggleLanguage,
    scrollToTop,
    showNotification,
    isMobile,
    getScrollPosition
};
