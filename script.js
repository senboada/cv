// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize Lenis Smooth Scrolling
    console.log('🚀 Inicializando Lenis...');
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
    });

    console.log('✅ Lenis inicializado:', lenis);

    // Lenis scroll loop
    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Update scroll position for parallax effects
    lenis.on('scroll', (e) => {
        updateParallaxElements(e.scroll);
        updateTechParticles(e.scroll);
    });

    // Verify tech particles are loaded
    setTimeout(() => {
        const techParticles = document.querySelectorAll('.tech-particle');
        console.log('🎨 Tech particles encontradas:', techParticles.length);
        
        if (techParticles.length === 0) {
            console.error('❌ No se encontraron tech particles');
        } else {
            console.log('✅ Tech particles cargadas correctamente');
        }
    }, 1000);
    
    // Navigation functionality
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile navigation toggle
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Navigation scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Active navigation link based on scroll position
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavigation() {
        const scrollPos = window.scrollY + 200;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavigation);

    // Typing animation for hero title
    const typingText = document.querySelector('.typing-text');
    const text = 'Hola, soy Steven';
    let index = 0;
    
    function typeWriter() {
        if (index < text.length) {
            typingText.textContent = text.slice(0, index + 1);
            index++;
            setTimeout(typeWriter, 150);
        }
    }
    
    // Start typing animation after a short delay
    setTimeout(typeWriter, 1000);

    // Animated counters for statistics
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target + '+';
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                
                // Animate counters when they come into view
                if (entry.target.classList.contains('stat-number')) {
                    const target = parseInt(entry.target.getAttribute('data-target'));
                    animateCounter(entry.target, target);
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll(`
        .section-header, 
        .about-text, 
        .about-stats, 
        .skill-category, 
        .timeline-item, 
        .project-card, 
        .contact-item, 
        .contact-cta,
        .education-item,
        .certification-item
    `);

    animatedElements.forEach(element => {
        observer.observe(element);
    });

    // Observe stat numbers separately
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(element => {
        observer.observe(element);
    });

    // Smooth scrolling for anchor links with Lenis
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                lenis.scrollTo(targetSection, {
                    offset: -80,
                    duration: 1.5,
                    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
                });
            }
        });
    });

    // Parallax effects for different elements
    function updateParallaxElements(scroll) {
        const heroShapes = document.querySelectorAll('.shape');
        const heroContent = document.querySelector('.hero-content');
        const sectionHeaders = document.querySelectorAll('.section-header');
        
        // Hero shapes parallax
        heroShapes.forEach((shape, index) => {
            const speed = 0.3 + (index * 0.1);
            const yPos = scroll * speed;
            shape.style.transform = `translate3d(0, ${yPos}px, 0)`;
        });

        // Hero content parallax
        if (heroContent) {
            const yPos = scroll * 0.1;
            heroContent.style.transform = `translate3d(0, ${yPos}px, 0)`;
        }

        // Section headers parallax
        sectionHeaders.forEach((header, index) => {
            const rect = header.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const speed = 0.05;
                const yPos = (scroll - header.offsetTop + window.innerHeight) * speed;
                header.style.transform = `translate3d(0, ${yPos}px, 0)`;
            }
        });
    }

    // Tech particles animation with scroll
    function updateTechParticles(scroll) {
        const techParticles = document.querySelectorAll('.tech-particle');
        
        techParticles.forEach((particle, index) => {
            const speed = 0.2 + (index * 0.02);
            const rotateSpeed = 0.1 + (index * 0.01);
            const yPos = scroll * speed;
            const rotate = scroll * rotateSpeed;
            
            // Create a wave-like movement
            const wave = Math.sin(scroll * 0.01 + index) * 10;
            
            particle.style.transform = `translate3d(${wave}px, ${yPos}px, 0) rotate(${rotate}deg)`;
            
            // Change opacity based on scroll position
            const opacity = 0.3 + Math.sin(scroll * 0.005 + index * 0.5) * 0.2;
            particle.style.opacity = Math.max(0.1, Math.min(0.6, opacity));
        });
    }


    // Tech icons hover effects
    const techIcons = document.querySelectorAll('.tech-icon');
    techIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            const techName = this.getAttribute('data-tech');
            
            // Create tooltip
            const tooltip = document.createElement('div');
            tooltip.className = 'tech-tooltip';
            tooltip.textContent = techName;
            tooltip.style.cssText = `
                position: absolute;
                bottom: -40px;
                left: 50%;
                transform: translateX(-50%);
                background: var(--text-primary);
                color: white;
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 12px;
                font-weight: 600;
                white-space: nowrap;
                z-index: 1000;
                pointer-events: none;
                opacity: 0;
                transition: opacity 0.3s ease;
            `;
            
            this.appendChild(tooltip);
            
            // Fade in tooltip
            setTimeout(() => {
                tooltip.style.opacity = '1';
            }, 10);
        });
        
        icon.addEventListener('mouseleave', function() {
            const tooltip = this.querySelector('.tech-tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });

    // Advanced scroll-triggered animations
    function initScrollTriggerAnimations() {
        // Timeline items staggered reveal
        const timelineItems = document.querySelectorAll('.timeline-item');
        timelineItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = `translateY(50px)`;
            item.style.transition = 'all 0.8s cubic-bezier(0.25, 1, 0.5, 1)';
            item.style.transitionDelay = `${index * 0.1}s`;
        });

        // Project cards reveal animation
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = `translateY(30px) scale(0.95)`;
            card.style.transition = 'all 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
            card.style.transitionDelay = `${index * 0.15}s`;
        });

        // Education items reveal animation
        const educationItems = document.querySelectorAll('.education-item');
        educationItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = `translateY(30px)`;
            item.style.transition = 'all 0.8s cubic-bezier(0.25, 1, 0.5, 1)';
            item.style.transitionDelay = `${index * 0.2}s`;
        });

        // Certification items reveal animation
        const certificationItems = document.querySelectorAll('.certification-item');
        certificationItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = `translateY(20px)`;
            item.style.transition = 'all 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
            item.style.transitionDelay = `${index * 0.1}s`;
        });

        // Skill tags wave animation
        const skillTags = document.querySelectorAll('.skill-tag');
        skillTags.forEach((tag, index) => {
            tag.style.opacity = '0';
            tag.style.transform = 'translateY(20px)';
            tag.style.transition = 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
            tag.style.transitionDelay = `${index * 0.05}s`;
        });
    }

    // Enhanced intersection observer
    const enhancedObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                // Timeline animations
                if (element.classList.contains('timeline-item')) {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }
                
                // Project cards animations
                if (element.classList.contains('project-card')) {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0) scale(1)';
                }
                
                // Education items animations
                if (element.classList.contains('education-item')) {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }
                
                // Certification items animations
                if (element.classList.contains('certification-item')) {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }
                
                // Skill tags animations
                if (element.classList.contains('skill-tag')) {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }
                
                enhancedObserver.unobserve(element);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });

    // Initialize animations
    setTimeout(() => {
        initScrollTriggerAnimations();
        
        // Observe elements for enhanced animations
        document.querySelectorAll('.timeline-item, .project-card, .skill-tag, .education-item, .certification-item').forEach(el => {
            enhancedObserver.observe(el);
        });
    }, 100);

    // Project card hover effects
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Mouse cursor trail effect
    let mouseTrail = [];
    const maxTrailLength = 10;

    function createCursorTrail(e) {
        // Only on desktop
        if (window.innerWidth > 768) {
            mouseTrail.push({
                x: e.clientX,
                y: e.clientY,
                time: Date.now()
            });

            if (mouseTrail.length > maxTrailLength) {
                mouseTrail.shift();
            }

            updateCursorTrail();
        }
    }

    function updateCursorTrail() {
        const currentTime = Date.now();
        mouseTrail = mouseTrail.filter(point => currentTime - point.time < 1000);
        
        mouseTrail.forEach((point, index) => {
            const age = currentTime - point.time;
            const opacity = Math.max(0, 1 - age / 1000);
            
            // Create trail dots
            const dot = document.createElement('div');
            dot.style.cssText = `
                position: fixed;
                top: ${point.y}px;
                left: ${point.x}px;
                width: ${2 + index}px;
                height: ${2 + index}px;
                background: var(--primary);
                border-radius: 50%;
                opacity: ${opacity * 0.3};
                pointer-events: none;
                z-index: 9999;
                transform: translate(-50%, -50%);
                transition: opacity 0.1s ease;
            `;
            
            document.body.appendChild(dot);
            
            setTimeout(() => {
                dot.remove();
            }, 100);
        });
    }

    // Add mouse trail on desktop
    document.addEventListener('mousemove', createCursorTrail);

    // Skill tags interactive effects
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach(tag => {
        tag.addEventListener('click', function() {
            // Create ripple effect
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = (rect.width / 2 - size / 2) + 'px';
            ripple.style.top = (rect.height / 2 - size / 2) + 'px';
            
            this.style.position = 'relative';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add CSS for ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
        
        .fade-in-up {
            animation: fadeInUp 0.8s ease-out forwards;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);

    // Contact form enhancement (if you add a form later)
    const contactButtons = document.querySelectorAll('.btn');
    contactButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });

    // Performance optimizations
    const performanceOptimizations = {
        // Throttle resize events
        handleResize: debounce(() => {
            // Recalculate animations on resize
            if (window.innerWidth <= 768) {
                // Disable heavy animations on mobile
                document.body.classList.add('mobile-optimized');
                // Reduce tech particle count on mobile
                optimizeTechParticlesForMobile();
            } else {
                document.body.classList.remove('mobile-optimized');
                // Restore all tech particles on desktop
                restoreAllTechParticles();
            }
        }, 250),

        // Optimize scroll performance
        handleVisibilityChange: () => {
            if (document.hidden) {
                // Pause animations when tab is not visible
                document.body.classList.add('animations-paused');
            } else {
                document.body.classList.remove('animations-paused');
            }
        }
    };

    // Optimize tech particles for mobile
    function optimizeTechParticlesForMobile() {
        const techParticles = document.querySelectorAll('.tech-particle');
        techParticles.forEach((particle, index) => {
            if (index > 10) { // Show only first 10 particles on mobile
                particle.style.display = 'none';
            } else {
                particle.style.animationDuration = '80s';
                particle.style.fontSize = '1.2rem';
            }
        });
    }

    // Restore all tech particles for desktop
    function restoreAllTechParticles() {
        const techParticles = document.querySelectorAll('.tech-particle');
        techParticles.forEach((particle) => {
            particle.style.display = '';
            particle.style.animationDuration = '';
            particle.style.fontSize = '';
        });
    }

    // Debounce utility function
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Add performance event listeners
    window.addEventListener('resize', performanceOptimizations.handleResize);
    document.addEventListener('visibilitychange', performanceOptimizations.handleVisibilityChange);

    // Initialize optimizations on load
    setTimeout(() => {
        performanceOptimizations.handleResize();
    }, 500);

    // Add loading animation
    window.addEventListener('load', function() {
        const loader = document.querySelector('.loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 300);
        }
        
        // Start hero animations
        document.body.classList.add('loaded');
    });

    // Preload critical resources
    function preloadImages() {
        const images = [
            // Add any images you might want to preload
        ];
        
        images.forEach(src => {
            const img = new Image();
            img.src = src;
        });
    }
    
    preloadImages();

    // Console message for developers
    console.log(`
    🚀 ¡Hola! Soy Steven Boada
    
    ¿Te gusta lo que ves? Este sitio fue creado con:
    - HTML5 semántico
    - CSS3 con animaciones modernas
    - JavaScript vanilla (sin frameworks!)
    - Diseño responsive
    - Optimizaciones de rendimiento
    
    📧 Contacto: nboadam@ucentral.edu.co
    💼 LinkedIn: https://www.linkedin.com/in/steven-boada-muñoz-0332461a1
    
    ¡Trabajemos juntos! 💻✨
    `);
});