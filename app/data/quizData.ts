export type QuizQuestion = {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  correctMessage: string;
  wrongMessage: string;
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What makes a love story truly special?",
    options: ["Beautiful gifts", "Understanding each other", "Expensive dates", "Perfect photographs"],
    correctAnswer: 1,
    correctMessage: "Exactly! Understanding makes our bond beautiful ❤️",
    wrongMessage: "Aww! That's okay, our love is still perfect 💕",
  },
  {
    id: 2,
    question: "What is the sweetest part of a simple moment together?",
    options: ["Being on our phones", "Making every moment count", "Rushing to the next plan", "Keeping it ordinary"],
    correctAnswer: 1,
    correctMessage: "The little moments become forever memories with you ❤️",
    wrongMessage: "No worries - every ordinary moment with you feels special 💗",
  },
  {
    id: 3,
    question: "How do you make a hard day feel better?",
    options: ["Silence", "A familiar smile and a warm hug", "Walking away", "Pretending nothing happened"],
    correctAnswer: 1,
    correctMessage: "A hug can say everything the heart wants to feel 🌹",
    wrongMessage: "Still, my heart will always listen when you need me 💕",
  },
  {
    id: 4,
    question: "What matters most when love meets disagreement?",
    options: ["Winning the argument", "Understanding and patience", "Keeping score", "Giving up"],
    correctAnswer: 1,
    correctMessage: "Your heart and mine are always stronger when we listen ❤️",
    wrongMessage: "We can disagree and still choose each other every time 💗",
  },
  {
    id: 5,
    question: "What kind of memories deserve the best place in our hearts?",
    options: ["Perfect and planned only", "The silly, real, and honest ones", "Only big celebrations", "Forgotten moments"],
    correctAnswer: 1,
    correctMessage: "The beautiful mess of real life is our favorite story ✨",
    wrongMessage: "Even our silly mistakes become stories worth smiling about 💕",
  },
  {
    id: 6,
    question: "What makes a hug unforgettable?",
    options: ["How long it lasts", "The feeling that you are home", "How fancy it looks", "A perfect pose"],
    correctAnswer: 1,
    correctMessage: "Yes - in your arms, the whole world can feel like home 🤍",
    wrongMessage: "And somehow, every hug with you feels like home 💗",
  },
  {
    id: 7,
    question: "What should our future be filled with?",
    options: ["Only perfect days", "Little moments, laughter, and growing together", "No surprises", "Keeping everything the same"],
    correctAnswer: 1,
    correctMessage: "Endless little moments with you sounds like forever ❤️",
    wrongMessage: "Perfect or not, I choose the journey with you 💕",
  },
  {
    id: 8,
    question: "How do we keep love feeling new?",
    options: ["Never talking about feelings", "Choosing each other every day", "Taking each other for granted", "Waiting for magic"],
    correctAnswer: 1,
    correctMessage: "That is true magic - choosing each other, again and again 🌹",
    wrongMessage: "And I promise to keep choosing you, no matter what 💗",
  },
  {
    id: 9,
    question: "What is the best gift in a relationship?",
    options: ["Expensive things", "Time, trust, and honest love", "Winning every time", "A picture-perfect life"],
    correctAnswer: 1,
    correctMessage: "Your time and trust are treasures I hold close to my heart ❤️",
    wrongMessage: "One thing is certain - you are my favorite person 💕",
  },
  {
    id: 10,
    question: "Which ending is best for our little love story?",
    options: ["A sudden goodbye", "A lifetime of shared smiles", "An unfinished chapter", "A story without surprises"],
    correctAnswer: 1,
    correctMessage: "Our story is just beginning - and I choose you for every chapter 💍",
    wrongMessage: "However many chapters come, I hope we always find our way back 💗",
  },
];
