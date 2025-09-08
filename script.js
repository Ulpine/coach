// script.js

// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', function() {

    // Navigation Mobile
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Fermer le menu mobile lors du clic sur un lien
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Navigation Sticky et Scroll Effect
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // Smooth Scroll pour les liens d'ancrage
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                const offset = 80; // Hauteur de la navbar
                const targetPosition = target.offsetTop - offset;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Animation des compteurs (Hero Stats)
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; // Vitesse d'animation

    const animateCounters = () => {
        counters.forEach(counter => {
            const animate = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const increment = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + increment);
                    setTimeout(animate, 10);
                } else {
                    counter.innerText = target;

                    // Ajouter le symbole % pour le taux de réussite
                    if (target === 98) {
                        counter.innerText = target + '%';
                    }
                    // Ajouter le + pour les clients
                    if (target === 500) {
                        counter.innerText = target + '+';
                    }
                }
            };
            animate();
        });
    };

    // Observer pour déclencher l'animation des compteurs
    const statsSection = document.querySelector('.hero-stats');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // Animation au scroll (Reveal Elements)
    const revealElements = () => {
        const elements = document.querySelectorAll('.service-card, .program-card, .about-content, .contact-item');

        elements.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;

            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('revealed');
            }
        });
    };

    window.addEventListener('scroll', revealElements);
    revealElements(); // Appel initial

    // Slider de témoignages
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;

    const showSlide = (index) => {
        // Masquer tous les témoignages
        testimonialCards.forEach(card => {
            card.classList.remove('active');
        });

        // Désactiver tous les dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });

        // Afficher le témoignage actuel
        if (testimonialCards[index]) {
            testimonialCards[index].classList.add('active');
        }

        // Activer le dot correspondant
        if (dots[index]) {
            dots[index].classList.add('active');
        }
    };

    // Event listeners pour les dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });

    // Auto-play du slider
    const autoPlaySlider = () => {
        currentSlide = (currentSlide + 1) % testimonialCards.length;
        showSlide(currentSlide);
    };

    // Démarrer l'auto-play
    let sliderInterval = setInterval(autoPlaySlider, 5000);

    // Pause l'auto-play au survol
    const testimonialSlider = document.querySelector('.testimonials-slider');
    if (testimonialSlider) {
        testimonialSlider.addEventListener('mouseenter', () => {
            clearInterval(sliderInterval);
        });

        testimonialSlider.addEventListener('mouseleave', () => {
            sliderInterval = setInterval(autoPlaySlider, 5000);
        });
    }

    // Gestion du formulaire de contact
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Récupération des valeurs
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                program: document.getElementById('program').value,
                message: document.getElementById('message').value
            };

            // Animation du bouton
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            submitBtn.innerHTML = '<span>Envoi en cours...</span>';
            submitBtn.disabled = true;

            // Simulation d'envoi (remplacer par votre logique d'envoi réelle)
            setTimeout(() => {
                // Message de succès
                submitBtn.innerHTML = '<span>✓ Message envoyé!</span>';
                submitBtn.style.background = '#4CAF50';

                // Réinitialisation du formulaire
                contactForm.reset();

                // Retour à l'état normal après 3 secondes
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                }, 3000);

                // Log des données (remplacer par l'envoi réel)
                console.log('Formulaire soumis:', formData);
            }, 1500);
        });
    }

    // Parallax Effect pour le Hero
    const heroSection = document.querySelector('.hero-bg');

    if (heroSection) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;

            heroSection.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        });
    }

    // Animation des cartes au hover (effet 3D)
    const cards = document.querySelectorAll('.service-card, .program-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });

    // Lazy Loading des images (si vous ajoutez des images)
    const lazyImages = document.querySelectorAll('img[data-src]');

    if (lazyImages.length > 0) {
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

        lazyImages.forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Active Link Highlighting (met en surbrillance le lien actif dans la navigation)
    const sections = document.querySelectorAll('section[id]');

    const highlightActiveLink = () => {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                // Retirer la classe active de tous les liens
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });

                // Ajouter la classe active au lien correspondant
                if (correspondingLink) {
                    correspondingLink.classList.add('active');
                }
            }
        });
    };

    window.addEventListener('scroll', highlightActiveLink);

    // Animation de typing pour le titre Hero (optionnel)
    const heroTitle = document.querySelector('.hero-title');

    if (heroTitle) {
        const typeWriter = (element, text, speed = 100) => {
            let index = 0;

            const type = () => {
                if (index < text.length) {
                    element.textContent += text.charAt(index);
                    index++;
                    setTimeout(type, speed);
                }
            };

            // Décommenter pour activer l'effet de typing
            // element.textContent = '';
            // type();
        };
    }

    // Gestion du scroll pour le bouton scroll-to-top
    const createScrollToTop = () => {
        const button = document.createElement('button');
        button.className = 'scroll-to-top';
        button.innerHTML = '↑';
        button.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            width: 50px;
            height: 50px;
            background: var(--gradient-primary);
            color: white;
            border: none;
            border-radius: 50%;
            font-size: 20px;
            cursor: pointer;
            opacity: 0;
            transition: all 0.3s ease;
            z-index: 1000;
            box-shadow: 0 4px 15px rgba(255, 107, 53, 0.3);
        `;

        document.body.appendChild(button);

        // Afficher/Masquer le bouton selon le scroll
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 500) {
                button.style.opacity = '1';
                button.style.transform = 'translateY(0)';
            } else {
                button.style.opacity = '0';
                button.style.transform = 'translateY(100px)';
            }
        });

        // Scroll to top au clic
        button.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    };

    createScrollToTop();

    // Gestion de la validation du formulaire en temps réel
    const formInputs = document.querySelectorAll('.contact-form input, .contact-form textarea');

    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });

        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });

    function validateField(field) {
        const fieldType = field.type;
        const fieldValue = field.value.trim();

        // Retirer les erreurs précédentes
        field.classList.remove('error');
        removeErrorMessage(field);

        // Validation selon le type de champ
        if (fieldValue === '') {
            showError(field, 'Ce champ est requis');
            return false;
        }

        if (fieldType === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(fieldValue)) {
                showError(field, 'Veuillez entrer une adresse email valide');
                return false;
            }
        }

        if (fieldType === 'tel') {
            const phoneRegex = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;
            if (!phoneRegex.test(fieldValue)) {
                showError(field, 'Veuillez entrer un numéro de téléphone valide');
                return false;
            }
        }

        field.classList.add('valid');
        return true;
    }

    function showError(field, message) {
        field.classList.add('error');

        const errorElement = document.createElement('span');
        errorElement.className = 'error-message';
        errorElement.textContent = message;
        errorElement.style.cssText = `
            color: #ff4444;
            font-size: 0.875rem;
            margin-top: 0.25rem;
            display: block;
        `;

        field.parentElement.appendChild(errorElement);
    }

    function removeErrorMessage(field) {
        const errorMessage = field.parentElement.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    }

    // Animation de particules pour le background (optionnel)
    const createParticles = () => {
        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'particles';
        particlesContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 0;
        `;

        // Créer quelques particules animées
        for (let i = 0; i < 5; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 300 + 100}px;
                height: ${Math.random() * 300 + 100}px;
                background: radial-gradient(circle, rgba(255, 107, 53, 0.1) 0%, transparent 70%);
                border-radius: 50%;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                animation: float-particle ${Math.random() * 10 + 20}s infinite ease-in-out;
            `;
            particlesContainer.appendChild(particle);
        }

        // Ajouter le conteneur au hero section
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.position = 'relative';
            hero.appendChild(particlesContainer);
        }
    };

    // Décommenter pour activer les particules
    // createParticles();

    // Ajouter le CSS pour l'animation des particules
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float-particle {
            0%, 100% {
                transform: translate(0, 0) scale(1);
                opacity: 0.5;
            }
            25% {
                transform: translate(100px, -100px) scale(1.1);
                opacity: 0.7;
            }
            50% {
                transform: translate(-100px, 100px) scale(0.9);
                opacity: 0.3;
            }
            75% {
                transform: translate(50px, 50px) scale(1.05);
                opacity: 0.6;
            }
        }

        .revealed {
            animation: fadeInUp 0.6s ease-out forwards;
        }

        .nav-link.active::after {
            width: 100% !important;
        }

        input.error, textarea.error {
            border-color: #ff4444 !important;
        }

        input.valid, textarea.valid {
            border-color: #4CAF50 !important;
        }

        .scroll-to-top:hover {
            transform: translateY(-5px) !important;
            box-shadow: 0 6px 20px rgba(255, 107, 53, 0.4) !important;
        }
    `;
    document.head.appendChild(style);

    // Préchargement des ressources importantes
    const preloadResources = () => {
        const link = document.createElement('link');
        link.rel = 'preconnect';
        link.href = 'https://fonts.googleapis.com';
        document.head.appendChild(link);
    };

    preloadResources();

    // Performance: Débounce pour les événements de scroll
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

    // Appliquer le debounce aux fonctions de scroll gourmandes
    const debouncedRevealElements = debounce(revealElements, 100);
    const debouncedHighlightActiveLink = debounce(highlightActiveLink, 100);

    window.addEventListener('scroll', debouncedRevealElements);
    window.addEventListener('scroll', debouncedHighlightActiveLink);

    // Log de chargement complet
    console.log('Site Coach Sportif - Chargement complet ✓');

});
