// ===== SMOOTH SCROLL & NAVIGATION =====
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Active navigation highlighting
    function updateActiveNav() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    // Navbar background on scroll
    function updateNavbar() {
        const nav = document.querySelector('.nav');
        if (window.scrollY > 100) {
            nav.style.background = 'rgba(13, 13, 15, 0.95)';
            nav.style.borderBottomColor = 'rgba(250, 250, 250, 0.2)';
        } else {
            nav.style.background = 'rgba(13, 13, 15, 0.8)';
            nav.style.borderBottomColor = 'rgba(250, 250, 250, 0.1)';
        }
    }

    window.addEventListener('scroll', () => {
        updateActiveNav();
        updateNavbar();
    });

    // ===== INTERSECTION OBSERVER ANIMATIONS =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll(`
        .about-content,
        .project,
        .supporting-project,
        .experience-item,
        .education-content,
        .experience-header,
        .skills-content,
        .contact-content
    `);

    animatedElements.forEach((el, index) => {
        el.classList.add('fade-in');
        // Stagger animations for similar elements
        if (el.classList.contains('supporting-project') || el.classList.contains('experience-item')) {
            el.style.transitionDelay = `${index * 0.1}s`;
        }
        // Different animation timing for education and experience sections
        if (el.classList.contains('education-content')) {
            el.style.transitionDelay = '0.1s';
        }
        if (el.classList.contains('experience-header')) {
            el.style.transitionDelay = '0.3s';
        }
        observer.observe(el);
    });

    // ===== ENHANCED INTERACTIONS =====
    
    // Project hover effects
    const projects = document.querySelectorAll('.project');
    projects.forEach(project => {
        const img = project.querySelector('.project-img');
        
        project.addEventListener('mouseenter', () => {
            if (img) {
                img.style.transform = 'scale(1.05)';
            }
        });
        
        project.addEventListener('mouseleave', () => {
            if (img) {
                img.style.transform = 'scale(1)';
            }
        });
    });

    // Copy email functionality
    const emailLink = document.querySelector('a[href^="mailto:"]');
    if (emailLink) {
        emailLink.addEventListener('click', function(e) {
            e.preventDefault();
            const email = this.href.replace('mailto:', '');
            
            // Copy to clipboard
            navigator.clipboard.writeText(email).then(() => {
                // Show feedback
                const originalText = this.querySelector('.contact-value').textContent;
                this.querySelector('.contact-value').textContent = 'Copied!';
                
                setTimeout(() => {
                    this.querySelector('.contact-value').textContent = originalText;
                }, 2000);
            }).catch(() => {
                // Fallback: open email client
                window.location.href = this.href;
            });
        });
    }

    // ===== PERFORMANCE OPTIMIZATIONS =====
    
    // Throttle scroll events
    let ticking = false;
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateActiveNav();
                updateNavbar();
                ticking = false;
            });
            ticking = true;
        }
    }

    window.addEventListener('scroll', requestTick);

    // ===== KEYBOARD NAVIGATION =====
    
    // Focus management for accessibility
    const focusableElements = document.querySelectorAll(`
        a[href],
        button,
        input,
        textarea,
        select,
        [tabindex]:not([tabindex="-1"])
    `);

    // Skip to main content (for screen readers)
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab' && e.shiftKey && document.activeElement === focusableElements[0]) {
            // Focus last element when shift+tab from first element
            e.preventDefault();
            focusableElements[focusableElements.length - 1].focus();
        } else if (e.key === 'Tab' && !e.shiftKey && document.activeElement === focusableElements[focusableElements.length - 1]) {
            // Focus first element when tab from last element
            e.preventDefault();
            focusableElements[0].focus();
        }
    });

    // ===== LOADING OPTIMIZATIONS =====
    
    // Simple image loading - no lazy loading for project images
    const projectImages = document.querySelectorAll('.project-img');
    projectImages.forEach(img => {
        img.style.opacity = '1';
        img.style.visibility = 'visible';
        
        if (!img.complete) {
            img.onload = () => {
                img.style.opacity = '1';
                img.style.visibility = 'visible';
            };
            
            img.onerror = () => {
                console.warn('Project image failed to load:', img.src);
                img.style.opacity = '1';
                img.style.visibility = 'visible';
            };
        }
    });

    // ===== EASTER EGGS =====
    
    // Konami code easter egg (for fun)
    let konamiCode = [];
    const konamiSequence = [
        'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
        'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
        'KeyB', 'KeyA'
    ];

    document.addEventListener('keydown', function(e) {
        konamiCode.push(e.code);
        
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (konamiCode.join(',') === konamiSequence.join(',')) {
            // Easter egg: subtle color change
            document.body.style.background = 'linear-gradient(45deg, #0D0D0F, #1a0f2e)';
            console.log('🎮 Nice! You found the easter egg. - Ishaan');
            konamiCode = [];
        }
    });

    // ===== MOBILE OPTIMIZATIONS =====
    
    // Touch-friendly interactions on mobile
    if ('ontouchstart' in window) {
        // Add touch class for mobile-specific styles
        document.body.classList.add('touch-device');
        
        // Prevent hover states from sticking on mobile
        const hoverElements = document.querySelectorAll('.project, .supporting-project, .experience-item, .contact-method');
        hoverElements.forEach(element => {
            element.addEventListener('touchstart', function() {
                this.classList.add('touch-active');
            });
            
            element.addEventListener('touchend', function() {
                setTimeout(() => {
                    this.classList.remove('touch-active');
                }, 300);
            });
        });
    }

    // ===== ANALYTICS & PERFORMANCE =====
    
    // Simple performance monitoring
    window.addEventListener('load', function() {
        // Log load time for optimization
        const loadTime = performance.now();
        console.log(`Portfolio loaded in ${Math.round(loadTime)}ms`);
        
        // Check if all critical resources loaded
        const criticalImages = document.querySelectorAll('.profile-img, .project-img');
        let imagesLoaded = 0;
        
        criticalImages.forEach(img => {
            // Ensure project images are visible
            if (img.classList.contains('project-img')) {
                img.style.opacity = '1';
                img.style.visibility = 'visible';
            }
            
            if (img.complete && img.naturalHeight !== 0) {
                imagesLoaded++;
            } else {
                img.addEventListener('load', () => {
                    if (img.classList.contains('project-img')) {
                        img.style.opacity = '1';
                        img.style.visibility = 'visible';
                    }
                    imagesLoaded++;
                    if (imagesLoaded === criticalImages.length) {
                        console.log('All critical images loaded');
                    }
                });
                
                img.addEventListener('error', () => {
                    console.warn('Failed to load image:', img.src);
                    imagesLoaded++;
                    if (imagesLoaded === criticalImages.length) {
                        console.log('All critical images processed');
                    }
                });
            }
        });
    });

    // ===== INITIAL SETUP =====
    
    // Set initial states
    updateActiveNav();
    updateNavbar();
    
    // Add loaded class to body for CSS transitions
    document.body.classList.add('loaded');
    
    console.log('🚀 Portfolio initialized - Built with intention, not templates');
});
