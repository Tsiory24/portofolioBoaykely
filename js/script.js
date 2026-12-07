// =====================
// Navigation Mobile
// =====================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle menu mobile
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animation hamburger
    hamburger.classList.toggle('active');
});

// Fermer le menu quand on clique sur un lien
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// =====================
// Navigation Active State
// =====================
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// =====================
// Redirection vers la page de détails
// =====================
const detailButtons = document.querySelectorAll('.btn-details');

// Rediriger vers la page de détails avec l'ID de l'expérience
detailButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const experienceItem = e.target.closest('.timeline-item');
        const experienceId = experienceItem.getAttribute('data-experience');
        // Redirection vers la page de détails avec l'ID en paramètre
        window.location.href = `expeDetails.html?id=${experienceId}`;
    });
});

// Anciennes données des expériences (à garder pour référence)
const experienceDetails = {
    1: {
        title: 'Lead Developer Full Stack',
        company: 'Tech Solutions Inc.',
        date: '2022 - Présent',
        description: 'En tant que Lead Developer, je dirige une équipe de 5 développeurs talentueux dans la conception et le développement de solutions web innovantes pour des clients internationaux.',
        responsibilities: [
            'Direction technique de projets complexes avec des architectures microservices',
            'Mentorat et formation des développeurs juniors et intermédiaires',
            'Mise en place de pipelines CI/CD avec GitHub Actions et AWS',
            'Architecture et conception de solutions scalables et performantes',
            'Code review et maintien des standards de qualité du code',
            'Gestion des sprints Agile et coordination avec les Product Owners'
        ],
        achievements: [
            'Réduction de 40% du temps de déploiement grâce à l\'automatisation',
            'Amélioration des performances des applications de 60%',
            'Migration réussie de 15 applications vers le cloud AWS',
            'Mise en place d\'une architecture serverless économisant 30% des coûts'
        ],
        technologies: ['React', 'Node.js', 'TypeScript', 'AWS', 'MongoDB', 'Docker', 'Kubernetes', 'GraphQL']
    },
    2: {
        title: 'Développeur Full Stack Senior',
        company: 'Digital Agency Paris',
        date: '2020 - 2022',
        description: 'Développement d\'applications web sur mesure pour des clients grands comptes dans divers secteurs (finance, e-commerce, santé).',
        responsibilities: [
            'Développement d\'applications web complexes avec Vue.js et Laravel',
            'Conception et optimisation de bases de données PostgreSQL',
            'Intégration d\'APIs RESTful et services tiers',
            'Participation active aux phases de conception et d\'architecture',
            'Collaboration étroite avec les designers UX/UI',
            'Formation et support technique aux clients'
        ],
        achievements: [
            'Développement d\'une plateforme e-commerce gérant 10 000+ transactions/jour',
            'Création d\'un CMS sur mesure utilisé par 50+ clients',
            'Réduction de 50% du temps de chargement des pages',
            'Prix de l\'innovation interne pour un projet de marketplace'
        ],
        technologies: ['Vue.js', 'Laravel', 'PHP', 'PostgreSQL', 'Docker', 'Redis', 'Elasticsearch', 'Git']
    },
    3: {
        title: 'Développeur Full Stack',
        company: 'Startup Innovante',
        date: '2018 - 2020',
        description: 'Développement de la plateforme SaaS principale de l\'entreprise, de la conception à la mise en production.',
        responsibilities: [
            'Conception et développement de la plateforme SaaS from scratch',
            'Développement d\'APIs RESTful avec Django REST Framework',
            'Création d\'interfaces utilisateur avec Angular',
            'Mise en place de l\'infrastructure de déploiement',
            'Optimisation des requêtes et performances de la base de données',
            'Rédaction de la documentation technique'
        ],
        achievements: [
            'Lancement réussi de la plateforme avec 1000+ utilisateurs la première année',
            'Architecture modulaire permettant l\'ajout rapide de nouvelles fonctionnalités',
            'Système de notifications en temps réel avec WebSocket',
            'Tableau de bord analytique avec visualisation de données'
        ],
        technologies: ['Angular', 'Python', 'Django', 'MySQL', 'WebSocket', 'Docker', 'Nginx', 'AWS']
    },
    4: {
        title: 'Développeur Web Junior',
        company: 'Web Agency Lyon',
        date: '2017 - 2018',
        description: 'Premier poste en tant que développeur, travail sur divers projets web pour des PME locales.',
        responsibilities: [
            'Développement de sites web responsives avec HTML, CSS et JavaScript',
            'Intégration de thèmes WordPress et développement de plugins',
            'Maintenance et mise à jour de sites existants',
            'Optimisation SEO et performances web',
            'Support technique clients',
            'Gestion de projets avec des délais serrés'
        ],
        achievements: [
            'Développement de 20+ sites web pour différents clients',
            'Amélioration du référencement naturel de 150% pour un client majeur',
            'Création d\'un thème WordPress réutilisable pour l\'agence',
            'Satisfaction client de 95%'
        ],
        technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'WordPress', 'MySQL', 'jQuery', 'Bootstrap']
    }
};

// =====================
// Animation des barres de compétences
// =====================
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skillBars = entry.target.querySelectorAll('.skill-progress-fill');
            skillBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0';
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
            });
        }
    });
}, observerOptions);

const skillsSection = document.querySelector('.skills');
if (skillsSection) {
    observer.observe(skillsSection);
}

// =====================
// Formulaire de contact
// =====================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Récupérer les valeurs du formulaire
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };
    
    // Simuler l'envoi du formulaire
    console.log('Formulaire soumis:', formData);
    
    // Afficher un message de confirmation
    alert('Merci pour votre message ! Je vous répondrai dans les plus brefs délais.');
    
    // Réinitialiser le formulaire
    contactForm.reset();
    
    // Note: Dans un environnement de production, vous devriez envoyer ces données
    // à un backend ou utiliser un service comme EmailJS, Formspree, etc.
});

// =====================
// Effet de parallaxe sur le hero (désactivé pour éviter les bugs)
// =====================
// Commenté car cela créait des problèmes d'affichage sur certaines sections

// =====================
// Animation des éléments au scroll avec Intersection Observer
// =====================
const observeElements = () => {
    const elements = document.querySelectorAll('.timeline-item, .skill-category, .contact-card, .about-content, .contact-info');
    const titles = document.querySelectorAll('.section-title');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate-on-scroll', 'animated');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '50px'
    });
    
    // Observer pour les titres
    const titleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                titleObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });
    
    elements.forEach(element => {
        element.classList.add('animate-on-scroll');
        observer.observe(element);
    });
    
    titles.forEach(title => {
        titleObserver.observe(title);
    });
};

// Lancer l'observation au chargement
document.addEventListener('DOMContentLoaded', observeElements);

// =====================
// Effet parallaxe sur le hero
// =====================
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('.hero');
            
            if (hero && scrolled < window.innerHeight) {
                const heroContent = document.querySelector('.hero-content');
                if (heroContent) {
                    heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
                    heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
                }
            }
            
            ticking = false;
        });
        
        ticking = true;
    }
});

// =====================
// Animation du texte highlight avec effet de lumière
// =====================
const highlight = document.querySelector('.highlight');
if (highlight) {
    highlight.addEventListener('mousemove', (e) => {
        const rect = highlight.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        highlight.style.setProperty('--mouse-x', `${x}px`);
        highlight.style.setProperty('--mouse-y', `${y}px`);
    });
}

// Désactiver l'effet de parallaxe sur mobile pour éviter les bugs
if (window.innerWidth < 768) {
    window.removeEventListener('scroll', () => {});
}

// =====================
// Animation de compteur pour les statistiques (si vous en ajoutez)
// =====================
const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
};

// =====================
// Smooth scroll pour les liens d'ancrage
// =====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// =====================
// Effet de typing sur le titre (optionnel)
// =====================
const typingEffect = () => {
    const text = document.querySelector('.hero-title');
    if (text) {
        const originalText = text.textContent;
        text.textContent = '';
        let index = 0;
        
        const typing = setInterval(() => {
            if (index < originalText.length) {
                text.textContent += originalText.charAt(index);
                index++;
            } else {
                clearInterval(typing);
            }
        }, 50);
    }
};

// Décommenter pour activer l'effet de typing
// window.addEventListener('load', typingEffect);

// =====================
// Chargement progressif des images (si vous ajoutez des images)
// =====================
const lazyLoadImages = () => {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
};

// Initialiser le lazy loading
lazyLoadImages();

// =====================
// Performance: Désactiver les animations sur les appareils peu performants
// =====================
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.scrollBehavior = 'auto';
}

console.log('Portfolio chargé avec succès! 🚀');
