// =====================
// Génération dynamique d'étoiles supplémentaires
// =====================
document.addEventListener('DOMContentLoaded', () => {
    const hero = document.querySelector('.hero');
    
    if (hero) {
        // Créer un conteneur pour les étoiles dynamiques
        const starsContainer = document.createElement('div');
        starsContainer.className = 'stars-container';
        starsContainer.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 0;
        `;
        
        // Générer 50 étoiles aléatoires
        for (let i = 0; i < 50; i++) {
            const star = document.createElement('div');
            const size = Math.random() * 2 + 1; // Taille entre 1 et 3px
            const x = Math.random() * 100; // Position X en %
            const y = Math.random() * 100; // Position Y en %
            const duration = Math.random() * 3 + 2; // Durée de scintillement entre 2 et 5s
            const delay = Math.random() * 3; // Délai initial entre 0 et 3s
            const opacity = Math.random() * 0.5 + 0.3; // Opacité entre 0.3 et 0.8
            
            star.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: white;
                border-radius: 50%;
                left: ${x}%;
                top: ${y}%;
                opacity: ${opacity};
                animation: twinkleStar ${duration}s ease-in-out ${delay}s infinite;
                box-shadow: 0 0 ${size * 2}px rgba(255, 255, 255, 0.5);
            `;
            
            starsContainer.appendChild(star);
        }
        
        // Ajouter le conteneur d'étoiles au hero
        hero.insertBefore(starsContainer, hero.firstChild);
    }
});

// Animation de scintillement pour les étoiles dynamiques
const style = document.createElement('style');
style.textContent = `
    @keyframes twinkleStar {
        0%, 100% {
            opacity: 0.3;
            transform: scale(1);
        }
        50% {
            opacity: 1;
            transform: scale(1.5);
        }
    }
`;
document.head.appendChild(style);
