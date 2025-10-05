import { calculateScore, getQuizFeedback } from '../src/utils/quizData';

describe('Quiz Logic', () => {
  const mockQuestions = [
    {
      type: 'multiple-choice',
      correctAnswer: 0
    },
    {
      type: 'true-false',
      correctAnswer: true
    },
    {
      type: 'ranking',
      correctOrder: [0, 1, 2],
      items: ['A', 'B', 'C']
    }
  ];

  test('calculates score correctly for perfect answers', () => {
    const answers = [0, true, [0, 1, 2]];
    const score = calculateScore(answers, mockQuestions);
    expect(score).toBe(30);
  });

  test('calculates score for partial ranking', () => {
    const answers = [0, true, [0, 2, 1]]; // 1 correct position in ranking
    const score = calculateScore(answers, mockQuestions);
    expect(score).toBe(23); // 10 + 10 + 3
  });

  test('provides appropriate feedback for high scores', () => {
    const feedback = getQuizFeedback(28, 3);
    expect(feedback.title).toBe('Eco Champion!');
  });

  test('provides appropriate feedback for medium scores', () => {
    const feedback = getQuizFeedback(21, 3);
    expect(feedback.title).toBe('Green Advocate');
  });

  test('provides appropriate feedback for low scores', () => {
    const feedback = getQuizFeedback(15, 3);
    expect(feedback.title).toBe('Eco Learner');
  });
});