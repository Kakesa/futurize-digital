export interface ProjectTestimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  image: string;
}

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  challenge: string;
  solution: string;
  results: string[];
  technologies: string[];
  impact: string;
  duration: string;
  client: string;
  year: string;
  mainImage: string;
  gallery: string[];
  color: string;
  testimonials: ProjectTestimonial[];
}

export const projects: Project[] = [
  {
    id: "santeconnect",
    title: "SantéConnect",
    shortDescription: "Plateforme de télémédecine connectant les patients ruraux aux médecins spécialistes. Réduction de 60% des déplacements inutiles.",
    fullDescription: "SantéConnect est une plateforme révolutionnaire de télémédecine conçue pour briser les barrières géographiques dans l'accès aux soins de santé. Cette solution innovante permet aux patients des zones rurales de consulter des médecins spécialistes sans avoir à parcourir de longues distances.",
    challenge: "Dans de nombreuses régions rurales d'Afrique, l'accès aux soins spécialisés reste un défi majeur. Les patients doivent souvent parcourir des centaines de kilomètres pour consulter un spécialiste, ce qui entraîne des coûts élevés, des pertes de temps et parfois des retards dangereux dans le traitement.",
    solution: "Nous avons développé une plateforme de télémédecine complète intégrant des consultations vidéo HD, un système de gestion des dossiers médicaux électroniques, et une interface intuitive adaptée aux connexions internet limitées. L'application fonctionne également en mode hors ligne pour les zones à faible connectivité.",
    results: [
      "15,000+ consultations réalisées en 18 mois",
      "Réduction de 60% des déplacements médicaux",
      "Temps d'attente moyen réduit de 3 semaines à 48 heures",
      "Taux de satisfaction patient de 94%",
      "Couverture étendue à 120 centres de santé ruraux"
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "WebRTC", "Socket.io", "AWS", "Docker"],
    impact: "15,000+ consultations réalisées",
    duration: "18 mois",
    client: "Ministère de la Santé",
    year: "2023",
    mainImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=800&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=800&h=600&fit=crop"
    ],
    color: "from-blue-500/20 to-cyan-500/20",
    testimonials: [
      {
        name: "Dr. Marie Kabongo",
        role: "Directrice Médicale",
        company: "Hôpital Régional de Kikwit",
        content: "SantéConnect a transformé notre façon de pratiquer la médecine. Nous pouvons maintenant atteindre des patients qui n'auraient jamais eu accès à des soins spécialisés.",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop"
      },
      {
        name: "Jean-Paul Mutombo",
        role: "Patient",
        company: "Village de Mbanza",
        content: "Grâce à cette plateforme, j'ai pu consulter un cardiologue sans quitter mon village. Cela m'a évité un voyage de 400 km et potentiellement sauvé la vie.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop"
      }
    ]
  },
  {
    id: "edunumerique",
    title: "EduNumerique",
    shortDescription: "Application mobile d'apprentissage permettant aux étudiants d'accéder à des cours de qualité même hors ligne.",
    fullDescription: "EduNumerique est une application mobile éducative révolutionnaire qui démocratise l'accès à l'éducation de qualité. Conçue pour fonctionner dans des environnements à faible connectivité, elle offre une expérience d'apprentissage complète et personnalisée.",
    challenge: "L'accès à une éducation de qualité reste un privilège dans de nombreuses régions. Les étudiants des zones reculées n'ont souvent pas accès aux ressources pédagogiques modernes, et les connexions internet instables rendent l'apprentissage en ligne traditionnel impossible.",
    solution: "Nous avons créé une application mobile qui télécharge intelligemment les contenus éducatifs pour une utilisation hors ligne. L'IA intégrée personnalise le parcours d'apprentissage de chaque étudiant, tandis que les fonctionnalités de gamification maintiennent l'engagement.",
    results: [
      "25,000+ étudiants actifs mensuellement",
      "Amélioration moyenne de 35% des notes",
      "500+ cours disponibles en 3 langues",
      "Taux de complétion des cours de 78%",
      "Partenariats avec 50 écoles secondaires"
    ],
    technologies: ["React Native", "Firebase", "TensorFlow", "Python", "MongoDB", "Google Cloud"],
    impact: "25,000+ étudiants actifs",
    duration: "12 mois",
    client: "ONG EducAfrica",
    year: "2023",
    mainImage: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&h=800&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=800&h=600&fit=crop"
    ],
    color: "from-green-500/20 to-emerald-500/20",
    testimonials: [
      {
        name: "Prof. Sarah Lumumba",
        role: "Directrice Pédagogique",
        company: "EducAfrica",
        content: "EduNumerique a révolutionné l'éducation dans nos communautés. Les étudiants sont plus engagés et leurs résultats s'améliorent de manière significative.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop"
      },
      {
        name: "Emmanuel Kasongo",
        role: "Étudiant",
        company: "Lycée de Lubumbashi",
        content: "Je peux maintenant étudier même quand il n'y a pas d'internet. L'application m'a aidé à préparer mes examens et j'ai obtenu les meilleures notes de ma classe.",
        image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&h=200&fit=crop"
      }
    ]
  },
  {
    id: "agritech-pro",
    title: "AgriTech Pro",
    shortDescription: "Système de gestion agricole utilisant l'IA pour optimiser les rendements et prédire les conditions climatiques.",
    fullDescription: "AgriTech Pro est une solution complète de gestion agricole qui utilise l'intelligence artificielle et l'Internet des Objets pour transformer l'agriculture traditionnelle en agriculture de précision. Cette plateforme aide les agriculteurs à maximiser leurs rendements tout en minimisant leur impact environnemental.",
    challenge: "Les agriculteurs africains font face à des défis croissants : changements climatiques imprévisibles, maladies des cultures, gestion inefficace des ressources en eau, et accès limité aux informations du marché. Ces facteurs entraînent des pertes considérables et menacent la sécurité alimentaire.",
    solution: "Nous avons développé un écosystème intelligent combinant des capteurs IoT, des drones de surveillance, et des algorithmes d'IA pour fournir des recommandations personnalisées en temps réel. La plateforme prédit les conditions météorologiques, détecte les maladies des cultures, et optimise l'irrigation.",
    results: [
      "+40% de productivité agricole moyenne",
      "Réduction de 30% de la consommation d'eau",
      "Détection précoce des maladies avec 95% de précision",
      "2,500+ exploitations agricoles connectées",
      "Économies moyennes de 25% sur les intrants"
    ],
    technologies: ["Python", "Machine Learning", "IoT", "AWS", "TensorFlow", "React", "PostgreSQL"],
    impact: "+40% de productivité agricole",
    duration: "24 mois",
    client: "Coopérative Agricole du Kasaï",
    year: "2022",
    mainImage: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1200&h=800&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1592982537447-6e2ad1093d44?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&h=600&fit=crop"
    ],
    color: "from-amber-500/20 to-orange-500/20",
    testimonials: [
      {
        name: "Pierre Tshisekedi",
        role: "Président",
        company: "Coopérative Agricole du Kasaï",
        content: "AgriTech Pro a modernisé nos pratiques agricoles. Nos membres ont vu leurs revenus augmenter significativement grâce aux prédictions précises et aux recommandations de la plateforme.",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop"
      },
      {
        name: "Mama Béatrice Ngoy",
        role: "Agricultrice",
        company: "Ferme Espoir",
        content: "Avant, je perdais souvent ma récolte à cause des maladies. Maintenant, l'application m'avertit dès qu'il y a un problème et me dit exactement quoi faire.",
        image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop"
      }
    ]
  }
];

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(project => project.id === id);
};
