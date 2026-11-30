const en = {
  meta: {
    siteName: "Calcul Kids",
    homeTitle: "Calcul Kids – Fun mental math game for children",
    homeDescription:
      "A free, colorful math game for kids aged 5 to 10. Practice addition, subtraction, multiplication and division with stars, hearts and stickers. No sign-up, works on phones and tablets.",
    playTitle: "Play – Calcul Kids",
    playDescription:
      "Choose an operation and a level, then answer 10 math questions. Win up to 3 stars!",
    notFoundTitle: "Page not found",
  },
  nav: {
    home: "Home",
    play: "Play",
    language: "Language",
    skip: "Skip to content",
  },
  home: {
    eyebrow: "Free math game for kids 5–10",
    title: "Learn math while you play!",
    lead: "Solve little math puzzles, win stars and collect stickers. Easy to start, fun to master.",
    cta: "Let's play!",
    howTitle: "How to play",
    steps: [
      { title: "Pick an operation", text: "Plus, minus, times, divide… or a mix of everything!" },
      { title: "Choose your level", text: "Chick for beginners, tiger for explorers, rocket for champions." },
      { title: "Answer 10 questions", text: "You have 3 hearts. Be quick, the timer is ticking!" },
      { title: "Win stars", text: "Get up to 3 stars and unlock a new sticker." },
    ],
    opsTitle: "Four operations to practice",
    ops: {
      add: "Addition",
      sub: "Subtraction",
      mul: "Multiplication",
      div: "Division",
    },
    opsText: {
      add: "Count up and add numbers together.",
      sub: "Take away and find what's left.",
      mul: "Learn the times tables from 1 to 12.",
      div: "Share equally, always with a whole result.",
    },
    parentsTitle: "For parents and teachers",
    parentsItems: [
      "No account, no ads, no data collected: progress stays on the device.",
      "Three levels that follow school progress: within 10, within 20, up to 100.",
      "Subtraction never gives negative numbers and division is always exact.",
      "Works on phones, tablets and computers, with a big on-screen keypad.",
    ],
    faqTitle: "Questions",
    faq: [
      {
        q: "What age is Calcul Kids for?",
        a: "Children from about 5 to 10 years old. The easy level uses answer buttons and pictures to count; the harder levels use a number pad.",
      },
      {
        q: "Is it free?",
        a: "Yes, completely free, with no sign-up and no advertising.",
      },
      {
        q: "Can my child play in French?",
        a: "Yes! Use the language button at the top of the page to switch between English and French.",
      },
    ],
  },
  play: {
    setupTitle: "Get ready!",
    chooseOperation: "1. Choose an operation",
    chooseLevel: "2. Choose a level",
    start: "Start",
    modes: {
      add: "Plus",
      sub: "Minus",
      mul: "Times",
      div: "Divide",
      mix: "Mix",
    },
    levels: {
      easy: "Easy",
      medium: "Medium",
      hard: "Hard",
    },
    levelHints: {
      easy: "Up to 10",
      medium: "Up to 20",
      hard: "Up to 100",
    },
    bestStars: "Best",
    question: "Question",
    of: "of",
    lives: "Hearts left",
    timeLeft: "Time left",
    streak: "in a row!",
    yourAnswer: "Your answer",
    check: "Check",
    erase: "Erase",
    quit: "Stop",
    countHelp: "Count to help you:",
    praise: ["Great!", "Super!", "Well done!", "Awesome!", "You rock!", "Perfect!"],
    oops: "Oops! The answer was",
    timeUp: "Time's up! The answer was",
    resultTitle: {
      3: "Amazing! You are a math champion!",
      2: "Great job! Keep going!",
      1: "Nice try! Practice makes perfect!",
      0: "Don't give up! Let's try again!",
    },
    score: "Right answers",
    newSticker: "New sticker unlocked!",
    playAgain: "Play again",
    changeGame: "Change game",
    stickersTitle: "My stickers",
    stickersEmpty: "Get 3 stars to win your first sticker!",
    sound: "Sound",
    soundOn: "Turn sound on",
    soundOff: "Turn sound off",
    stars: "stars",
  },
  notFound: {
    title: "Oops! This page got lost.",
    text: "Let's go back and play a game.",
    back: "Back home",
  },
  footer: {
    madeWith: "Made with love to help kids enjoy math.",
  },
};

export default en;
export type Dictionary = typeof en;
export type PlayDictionary = Dictionary["play"];
