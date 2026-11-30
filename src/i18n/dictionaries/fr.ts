import type { Dictionary } from "./en";

const fr: Dictionary = {
  meta: {
    siteName: "Calcul Kids",
    homeTitle: "Calcul Kids – Jeu de calcul mental amusant pour enfants",
    homeDescription:
      "Un jeu de maths gratuit et coloré pour les enfants de 5 à 10 ans. Entraîne-toi à l'addition, la soustraction, la multiplication et la division avec des étoiles, des cœurs et des autocollants. Sans inscription, sur téléphone et tablette.",
    playTitle: "Jouer – Calcul Kids",
    playDescription:
      "Choisis une opération et un niveau, puis réponds à 10 questions de calcul. Gagne jusqu'à 3 étoiles !",
    notFoundTitle: "Page introuvable",
  },
  nav: {
    home: "Accueil",
    play: "Jouer",
    language: "Langue",
    skip: "Aller au contenu",
  },
  home: {
    eyebrow: "Jeu de maths gratuit pour les 5–10 ans",
    title: "Apprends le calcul en t'amusant !",
    lead: "Résous de petits défis de calcul, gagne des étoiles et collectionne des autocollants. Facile pour commencer, amusant pour progresser.",
    cta: "On joue !",
    howTitle: "Comment jouer",
    steps: [
      { title: "Choisis une opération", text: "Plus, moins, fois, divisé… ou un mélange de tout !" },
      { title: "Choisis ton niveau", text: "Le poussin pour débuter, le tigre pour explorer, la fusée pour les champions." },
      { title: "Réponds à 10 questions", text: "Tu as 3 cœurs. Sois rapide, le chrono tourne !" },
      { title: "Gagne des étoiles", text: "Obtiens jusqu'à 3 étoiles et débloque un nouvel autocollant." },
    ],
    opsTitle: "Quatre opérations pour s'entraîner",
    ops: {
      add: "Addition",
      sub: "Soustraction",
      mul: "Multiplication",
      div: "Division",
    },
    opsText: {
      add: "Compter et ajouter des nombres.",
      sub: "Enlever et trouver ce qui reste.",
      mul: "Apprendre les tables de 1 à 12.",
      div: "Partager en parts égales, toujours avec un résultat entier.",
    },
    parentsTitle: "Pour les parents et les enseignants",
    parentsItems: [
      "Pas de compte, pas de publicité, aucune donnée collectée : la progression reste sur l'appareil.",
      "Trois niveaux qui suivent le programme : jusqu'à 10, jusqu'à 20, jusqu'à 100.",
      "La soustraction ne donne jamais de nombre négatif et la division tombe toujours juste.",
      "Fonctionne sur téléphone, tablette et ordinateur, avec un grand pavé numérique.",
    ],
    faqTitle: "Questions",
    faq: [
      {
        q: "Pour quel âge est Calcul Kids ?",
        a: "Pour les enfants d'environ 5 à 10 ans. Le niveau facile propose des boutons de réponse et des images à compter ; les niveaux plus difficiles utilisent un pavé numérique.",
      },
      {
        q: "Est-ce gratuit ?",
        a: "Oui, entièrement gratuit, sans inscription et sans publicité.",
      },
      {
        q: "Mon enfant peut-il jouer en anglais ?",
        a: "Oui ! Utilise le bouton de langue en haut de la page pour passer du français à l'anglais.",
      },
    ],
  },
  play: {
    setupTitle: "Prêt ?",
    chooseOperation: "1. Choisis une opération",
    chooseLevel: "2. Choisis un niveau",
    start: "C'est parti",
    modes: {
      add: "Plus",
      sub: "Moins",
      mul: "Fois",
      div: "Divisé",
      mix: "Mélange",
    },
    levels: {
      easy: "Facile",
      medium: "Moyen",
      hard: "Difficile",
    },
    levelHints: {
      easy: "Jusqu'à 10",
      medium: "Jusqu'à 20",
      hard: "Jusqu'à 100",
    },
    bestStars: "Record",
    question: "Question",
    of: "sur",
    lives: "Cœurs restants",
    timeLeft: "Temps restant",
    streak: "d'affilée !",
    yourAnswer: "Ta réponse",
    check: "Valider",
    erase: "Effacer",
    quit: "Arrêter",
    countHelp: "Compte pour t'aider :",
    praise: ["Bravo !", "Super !", "Bien joué !", "Génial !", "Trop fort !", "Parfait !"],
    oops: "Oups ! La réponse était",
    timeUp: "Temps écoulé ! La réponse était",
    resultTitle: {
      3: "Incroyable ! Tu es un champion du calcul !",
      2: "Très bien ! Continue comme ça !",
      1: "Bien essayé ! C'est en s'entraînant qu'on progresse !",
      0: "N'abandonne pas ! On réessaie ?",
    },
    score: "Bonnes réponses",
    newSticker: "Nouvel autocollant débloqué !",
    playAgain: "Rejouer",
    changeGame: "Changer de jeu",
    stickersTitle: "Mes autocollants",
    stickersEmpty: "Gagne 3 étoiles pour obtenir ton premier autocollant !",
    sound: "Son",
    soundOn: "Activer le son",
    soundOff: "Couper le son",
    stars: "étoiles",
  },
  notFound: {
    title: "Oups ! Cette page s'est perdue.",
    text: "Retournons jouer.",
    back: "Retour à l'accueil",
  },
  footer: {
    madeWith: "Fait avec amour pour aider les enfants à aimer les maths.",
  },
};

export default fr;
