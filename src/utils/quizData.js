export const quizQuestions = [
  {
    id: 1,
    type: 'multiple-choice',
    question: "Which of these has the biggest impact on reducing your carbon footprint?",
    options: [
      "Switching to renewable energy",
      "Reducing meat consumption",
      "Using public transportation",
      "Planting trees"
    ],
    correctAnswer: 0,
    explanation: "Switching to renewable energy can reduce household emissions by up to 2.5 tons of CO2 annually."
  },
  {
    id: 2,
    type: 'true-false',
    question: "Recycling aluminum saves 95% of the energy required to make new aluminum.",
    correctAnswer: true,
    explanation: "True! Recycling aluminum requires only 5% of the energy needed for primary production."
  },
  {
    id: 3,
    type: 'ranking',
    question: "Rank these actions by their environmental impact (most impactful first):",
    items: [
      "Install solar panels",
      "Use reusable shopping bags",
      "Reduce food waste",
      "Switch to LED bulbs"
    ],
    correctOrder: [0, 2, 3, 1],
    explanation: "Solar panels have the biggest impact, followed by reducing food waste, LED bulbs, and reusable bags."
  }
];

export const calculateScore = (answers, questions) => {
  let score = 0;
  
  answers.forEach((answer, index) => {
    const question = questions[index];
    
    if (question.type === 'multiple-choice') {
      if (answer === question.correctAnswer) score += 10;
    } else if (question.type === 'true-false') {
      if (answer === question.correctAnswer) score += 10;
    } else if (question.type === 'ranking') {
      const correctCount = answer.filter((item, idx) => 
        item === question.correctOrder[idx]
      ).length;
      score += Math.round((correctCount / question.correctOrder.length) * 10);
    }
  });
  
  return score;
};

export const getQuizFeedback = (score, totalQuestions) => {
  const percentage = (score / (totalQuestions * 10)) * 100;
  
  if (percentage >= 90) {
    return {
      title: "Eco Champion!",
      message: "You're leading the way in environmental knowledge!",
      tips: [
        "Consider mentoring others in sustainability",
        "Look into community environmental projects",
        "Explore advanced topics like carbon offsetting"
      ]
    };
  } else if (percentage >= 70) {
    return {
      title: "Green Advocate",
      message: "Great knowledge! Keep learning and taking action.",
      tips: [
        "Try implementing one new sustainable habit each month",
        "Join local environmental groups",
        "Educate friends and family about sustainability"
      ]
    };
  } else {
    return {
      title: "Eco Learner",
      message: "You're on the right path! Every bit of learning helps.",
      tips: [
        "Start with small changes like reducing plastic use",
        "Follow environmental news and blogs",
        "Take our quiz again after exploring the Learn section"
      ]
    };
  }
};