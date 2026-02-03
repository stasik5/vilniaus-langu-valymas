// Mobile Navigation
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');

// Toggle mobile menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Header scroll effect
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Back to Top Button
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // Validate required fields
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const service = document.getElementById('service').value;
    
    if (!name || !phone || !service) {
        alert('Prašome užpildyti visus būtinus laukus!');
        return;
    }
    
    // Validate phone number format (Lithuanian format)
    const phoneRegex = /^\+370\s?\d{3}\s?\d{2}\s?\d{3}$/;
    if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
        alert('Prašome įvesti teisingą telefono numerį (pvz.: +370 600 00000)');
        return;
    }
    
    // Simulate form submission (in real implementation, send to server)
    console.log('Form submitted:', data);
    
    // Show success message
    showSuccessMessage();
    
    // Reset form
    contactForm.reset();
});

function showSuccessMessage() {
    const formWrapper = document.querySelector('.contact-form-wrapper');
    
    // Create success message
    const successMessage = document.createElement('div');
    successMessage.className = 'form-success show';
    successMessage.innerHTML = `
        <h3>✓ Ačiū už Jūsų užklausą!</h3>
        <p>Susisieksime su Jumis per 24 valandas.</p>
    `;
    
    // Insert before form
    formWrapper.insertBefore(successMessage, contactForm);
    
    // Hide form temporarily
    contactForm.style.display = 'none';
    
    // Reset after 5 seconds
    setTimeout(() => {
        successMessage.remove();
        contactForm.style.display = 'block';
    }, 5000);
}

// Intersection Observer for animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Add animation classes to elements
document.querySelectorAll('.service-card, .pricing-card, .contact-item, .info-box').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Phone number formatting
const phoneInput = document.getElementById('phone');

phoneInput.addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 0) {
        if (value[0] === '8') {
            value = '370' + value.slice(1);
        }
        
        if (value.startsWith('370')) {
            if (value.length > 3) {
                value = value.slice(0, 3) + ' ' + value.slice(3);
            }
            if (value.length > 7) {
                value = value.slice(0, 7) + ' ' + value.slice(7, 9);
            }
            if (value.length > 10) {
                value = value.slice(0, 10) + ' ' + value.slice(10, 13);
            }
        }
        
        if (!value.startsWith('+')) {
            value = '+' + value;
        }
    }
    
    e.target.value = value;
});

// Lazy load images (when you add real images)
document.addEventListener('DOMContentLoaded', function() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    }
});

// Dynamic year in footer
const currentYear = new Date().getFullYear();
const yearElements = document.querySelectorAll('.footer-bottom p');
yearElements.forEach(el => {
    el.innerHTML = el.innerHTML.replace('2026', currentYear);
});

// Escape key to close mobile menu
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Click outside to close mobile menu
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Performance: Debounce resize events
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Handle resize if needed
        if (window.innerWidth > 768) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }, 250);
});

// Service area map placeholder interaction
const mapPlaceholder = document.querySelector('.map-placeholder');
if (mapPlaceholder) {
    mapPlaceholder.addEventListener('click', () => {
        // Open Google Maps with Vilnius coordinates
        window.open('https://www.google.com/maps/search/Vilnius,+Lietuva', '_blank');
    });
    
    mapPlaceholder.style.cursor = 'pointer';
    mapPlaceholder.title = 'Atidaryti žemėlapį';
}

// Pricing card hover effect enhancement
const pricingCards = document.querySelectorAll('.pricing-card');
pricingCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
    });
});

// Console welcome message
console.log('%c🪟 Langų Valymas', 'color: #0066cc; font-size: 24px; font-weight: bold;');
console.log('%cProfesionalus langų valymas Vilniuje', 'color: #666; font-size: 14px;');
console.log('%cSkambinkite: +370 600 00000', 'color: #ff9900; font-size: 14px; font-weight: bold;');