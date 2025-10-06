// DOM Elements
const navToggle = document.querySelector('.nav__toggle');
const navMenu = document.querySelector('.nav__menu');
const navLinks = document.querySelectorAll('.nav__link');
const contactForm = document.querySelector('.contact__form');
const header = document.querySelector('.header');

// Mobile menu toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('nav__menu--active');
    navToggle.classList.toggle('nav__toggle--active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('nav__menu--active');
        navToggle.classList.remove('nav__toggle--active');
    });
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerHeight = header.offsetHeight;
            const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Header background on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('header--scrolled');
    } else {
        header.classList.remove('header--scrolled');
    }
});

// Active navigation link highlighting
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + header.offsetHeight + 50;
    
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top + window.pageYOffset;
        const sectionBottom = sectionTop + section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            navLinks.forEach(link => link.classList.remove('nav__link--active'));
            if (navLink) {
                navLink.classList.add('nav__link--active');
            }
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);
window.addEventListener('load', updateActiveNavLink);

// Contact form handling
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const formData = new FormData(contactForm);
    
    // Add loading state
    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправляется...';
    submitBtn.classList.add('loading');
    
    // Simulate form submission (replace with actual form handling)
    try {
        await simulateFormSubmission(formData);
        
        // Success state
        submitBtn.textContent = 'Отправлено!';
        submitBtn.classList.remove('loading');
        submitBtn.classList.add('btn--success');
        
        // Reset form
        contactForm.reset();
        
        // Show success message
        showNotification('Сообщение успешно отправлено!', 'success');
        
        // Reset button after delay
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Отправить сообщение';
            submitBtn.classList.remove('btn--success');
        }, 3000);
        
    } catch (error) {
        // Error state
        submitBtn.disabled = false;
        submitBtn.textContent = 'Ошибка отправки';
        submitBtn.classList.remove('loading');
        submitBtn.classList.add('btn--error');
        
        showNotification('Ошибка при отправке сообщения. Попробуйте еще раз.', 'error');
        
        // Reset button after delay
        setTimeout(() => {
            submitBtn.textContent = 'Отправить сообщение';
            submitBtn.classList.remove('btn--error');
        }, 3000);
    }
});

// Simulate form submission
function simulateFormSubmission(formData) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate success (90% of the time)
            if (Math.random() > 0.1) {
                resolve({ success: true });
            } else {
                reject(new Error('Network error'));
            }
        }, 2000);
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.textContent = message;
    
    // Add styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '16px 24px',
        borderRadius: '8px',
        color: 'white',
        fontWeight: '500',
        zIndex: '9999',
        transform: 'translateX(400px)',
        transition: 'transform 0.3s ease',
        maxWidth: '400px'
    });
    
    // Set background color based on type
    const colors = {
        success: '#10B981',
        error: '#EF4444',
        info: '#3B82F6'
    };
    notification.style.backgroundColor = colors[type] || colors.info;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after delay
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 4000);
}

// Scroll animations for cards and elements
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe cards and sections
    const animatedElements = document.querySelectorAll(`
        .project-card,
        .blog-card,
        .skill-category,
        .highlight,
        .about__text,
        .contact__info
    `);
    
    animatedElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

// Add CSS for animations
function addScrollAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .animate-on-scroll {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .nav__menu--active {
            display: flex;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: var(--color-surface);
            flex-direction: column;
            padding: var(--space-16);
            border: 1px solid var(--color-border);
            border-top: none;
            box-shadow: var(--shadow-lg);
        }
        
        .nav__toggle--active span:nth-child(1) {
            transform: rotate(-45deg) translate(-5px, 6px);
        }
        
        .nav__toggle--active span:nth-child(2) {
            opacity: 0;
        }
        
        .nav__toggle--active span:nth-child(3) {
            transform: rotate(45deg) translate(-5px, -6px);
        }
        
        .nav__link--active {
            color: var(--color-primary) !important;
        }
        
        .header--scrolled {
            background: var(--color-surface);
            box-shadow: var(--shadow-sm);
        }
        
        .btn--success {
            background: var(--color-success) !important;
        }
        
        .btn--error {
            background: var(--color-error) !important;
        }
        
        @media (max-width: 768px) {
            .nav__menu {
                display: none;
            }
        }
    `;
    document.head.appendChild(style);
}

// Project card interactions
function initProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        const btn = card.querySelector('.project-card__btn');
        
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Add loading state
            btn.disabled = true;
            btn.textContent = 'Загружается...';
            btn.classList.add('loading');
            
            // Simulate loading
            setTimeout(() => {
                btn.disabled = false;
                btn.textContent = 'Посмотреть проект';
                btn.classList.remove('loading');
                
                showNotification('Демо-проект откроется в полной версии портфолио', 'info');
            }, 1500);
        });
    });
}

// Blog card interactions
function initBlogCards() {
    const blogCards = document.querySelectorAll('.blog-card__link');
    
    blogCards.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification('Статья откроется в полной версии блога', 'info');
        });
    });
}

// Theme detection and handling
function initTheme() {
    // Detect system theme preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Listen for changes in system theme
    prefersDark.addListener(() => {
        // You could add theme switching logic here
        console.log('System theme changed');
    });
}

// Keyboard navigation
function initKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        // Escape key closes mobile menu
        if (e.key === 'Escape') {
            navMenu.classList.remove('nav__menu--active');
            navToggle.classList.remove('nav__toggle--active');
        }
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    addScrollAnimationStyles();
    initScrollAnimations();
    initProjectCards();
    initBlogCards();
    initTheme();
    initKeyboardNavigation();
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        // Page is visible again
        updateActiveNavLink();
    }
});

// Smooth scrolling for browsers that don't support CSS scroll-behavior
if (!CSS.supports('scroll-behavior', 'smooth')) {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}