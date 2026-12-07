// =====================
// Données des expériences
// =====================
const experienceData = {
    1: {
        title: 'Fire Fight Robot - Projet Robotique',
        company: 'Projet Académique L1 Informatique',
        date: '2023',
        description: 'Le Fire Fight Robot est un robot autonome conçu pour détecter et éteindre un début de flamme sans intervention humaine. Ce projet illustre concrètement l\'intégration de l\'électronique, de l\'informatique embarquée et de la robotique au service d\'une application à forte utilité sociale : la sécurité incendie.',
        responsibilities: [
            'Conception de l\'architecture du système robotique',
            'Programmation Arduino UNO pour la coordination de tous les composants',
            'Intégration de 3 capteurs infrarouges pour la détection directionnelle de flammes',
            'Développement d\'algorithmes de localisation et de navigation autonome',
            'Pilotage de 4 moteurs via driver L298N pour le déplacement',
            'Contrôle d\'un servomoteur pour l\'orientation du tuyau d\'extinction',
            'Gestion d\'une pompe à eau pour l\'extinction automatique',
            'Configuration du système d\'alimentation avec 2 batteries Li-ion 3,7V en série'
        ],
        achievements: [
            'Création d\'un système totalement autonome sans intervention humaine',
            'Détection fiable des flammes à plusieurs mètres de distance',
            'Extinction réussie de flammes test en moins de 10 secondes',
            'Intégration réussie de composants électroniques et mécaniques complexes',
            'Démonstration fonctionnelle devant jury académique avec succès',
            'Application pratique des connaissances en électronique et programmation embarquée'
        ],
        technologies: ['Arduino UNO', 'C/C++', 'Capteurs IR', 'Driver L298N', 'Servomoteur', 'Li-ion Battery', 'Électronique', 'Robotique'],
        context: 'Projet académique de fin de semestre en L1 Informatique, réalisé en binôme. Objectif : créer une solution robotique autonome pour la sécurité incendie domestique.'
    },
    2: {
        title: 'Stagiaire Développeur Web',
        company: 'Entreprise Locale - Antananarivo',
        date: 'Été 2024',
        description: 'Stage de découverte du monde professionnel dans une entreprise de développement web. Participation au développement et à la maintenance de sites web pour clients locaux.',
        responsibilities: [
            'Développement de pages web responsives avec HTML5, CSS3 et JavaScript',
            'Intégration de maquettes graphiques fournies par l\'équipe design',
            'Développement de fonctionnalités dynamiques avec PHP',
            'Maintenance et mise à jour du site vitrine de l\'entreprise',
            'Tests de compatibilité sur différents navigateurs et appareils',
            'Création de pages adaptées aux mobiles (mobile-first)',
            'Documentation des modifications apportées aux projets',
            'Participation aux réunions d\'équipe et brainstorming'
        ],
        achievements: [
            'Développement de 5 pages web complètes intégrées aux projets clients',
            'Réduction du temps de chargement d\'un site de 30% grâce aux optimisations',
            'Création d\'un formulaire de contact avec validation côté client et serveur',
            'Amélioration de la compatibilité mobile de 3 sites existants',
            'Apprentissage rapide des outils et frameworks utilisés par l\'équipe',
            'Retour positif du maître de stage sur la qualité du travail fourni'
        ],
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'Bootstrap', 'MySQL', 'Git', 'VS Code'],
        context: 'Stage de 2 mois dans une petite entreprise de 8 personnes spécialisée dans la création de sites web pour PME locales.'
    },
    3: {
        title: 'Application de Gestion - Projet L1',
        company: 'Projet Académique Université',
        date: '2022-2023',
        description: 'Développement d\'une application de gestion de bibliothèque universitaire en Python. Projet réalisé en binôme dans le cadre du cours de programmation orientée objet.',
        responsibilities: [
            'Conception de la base de données SQLite pour stocker livres et emprunts',
            'Développement de l\'interface graphique avec Tkinter',
            'Implémentation du CRUD complet (Create, Read, Update, Delete)',
            'Création du système de gestion des emprunts et retours de livres',
            'Développement de la fonctionnalité de recherche par titre/auteur',
            'Génération de statistiques sur les livres les plus empruntés',
            'Tests unitaires des fonctions critiques',
            'Rédaction de la documentation technique et utilisateur'
        ],
        achievements: [
            'Application fonctionnelle gérant plus de 100 livres fictifs',
            'Interface utilisateur intuitive et facile d\'utilisation',
            'Note de 17/20 pour le projet final',
            'Respect des délais et des spécifications du cahier des charges',
            'Bonne maîtrise de la programmation orientée objet en Python',
            'Apprentissage du travail collaboratif avec Git/GitHub'
        ],
        technologies: ['Python', 'Tkinter', 'SQLite', 'Git', 'GitHub', 'POO', 'UML'],
        context: 'Projet de fin de semestre en L1 Informatique, réalisé en binôme sur une période de 6 semaines avec suivi hebdomadaire par l\'enseignant.'
    }
};

// =====================
// Afficher les détails de l'expérience
// =====================
document.addEventListener('DOMContentLoaded', () => {
    // Récupérer l'ID de l'expérience depuis l'URL
    const urlParams = new URLSearchParams(window.location.search);
    const expId = urlParams.get('id');
    
    if (expId && experienceData[expId]) {
        const exp = experienceData[expId];
        
        // Remplir les informations
        document.getElementById('expTitle').textContent = exp.title;
        document.getElementById('expCompany').textContent = exp.company;
        document.getElementById('expDate').textContent = exp.date;
        document.getElementById('expDescription').textContent = exp.description;
        
        // Contexte
        const contextDiv = document.getElementById('expContext');
        if (exp.context) {
            contextDiv.innerHTML = `<strong>Contexte :</strong> ${exp.context}`;
        } else {
            contextDiv.style.display = 'none';
        }
        
        // Responsabilités
        const responsibilitiesList = document.getElementById('expResponsibilities');
        responsibilitiesList.innerHTML = exp.responsibilities.map(item => `<li>${item}</li>`).join('');
        
        // Réalisations
        const achievementsList = document.getElementById('expAchievements');
        achievementsList.innerHTML = exp.achievements.map(item => `<li>${item}</li>`).join('');
        
        // Technologies
        const techDiv = document.getElementById('expTechnologies');
        techDiv.innerHTML = exp.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('');
        
        // Mettre à jour le titre de la page
        document.title = `${exp.title} - ${exp.company}`;
    } else {
        // Si l'ID n'existe pas, rediriger vers la page principale
        document.querySelector('.details-card').innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <i class="fas fa-exclamation-triangle" style="font-size: 4rem; color: var(--text-light); margin-bottom: 1rem;"></i>
                <h2>Expérience non trouvée</h2>
                <p style="color: var(--text-light); margin: 1rem 0;">L'expérience que vous recherchez n'existe pas.</p>
                <a href="index.html" class="back-button">Retour au Portfolio</a>
            </div>
        `;
    }
});

// Animation d'entrée
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

console.log('Détails de l\'expérience chargés! 📄');
