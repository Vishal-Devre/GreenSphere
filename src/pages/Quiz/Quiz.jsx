import QuizComponent from '../../components/Quiz/Quiz';
import './Quiz.css';

const Quiz = () => {
  return (
    <div className="quiz-page">
      <div className="container">
        <div className="page-header">
          <h1>Environmental Quiz</h1>
          <p>Test your knowledge and learn new facts about sustainability</p>
        </div>
        <QuizComponent />
      </div>
    </div>
  );
};

export default Quiz;