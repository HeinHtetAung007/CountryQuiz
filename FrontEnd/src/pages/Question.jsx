import "../css/Question.css";
import { useStoreState, useStoreActions } from "easy-peasy";

const Question = ({ question }) => {
  const isAnswered = useStoreState((state) => state.isAnswered);
  const userAnswers = useStoreState((state) => state.userAnswers);
  const setUserAnswers = useStoreActions((actions) => actions.setUserAnswers);

  const answered = isAnswered(question.id);
  const userAnswer = userAnswers.find(
    (answer) => answer.id === question.id,
  )?.answer;

  const handleAnswer = (choice) => {
    if (answered) return;

    const newAnswer = {
      id: question.id,
      answer: choice,
    };
    setUserAnswers([...userAnswers, newAnswer]);
  };

  return (
    <article className="questionPage">
      <p className="question">{question.question}</p>
      <div className="choiceButtons">
        {question.choices.map((choice, index) => {
          const isCorrectAnswer = choice === question.answer;
          const isWrongUserAnswer = answered && choice === userAnswer;
          const buttonText =
            answered && isCorrectAnswer
              ? `${choice} ✅`
              : isWrongUserAnswer
                ? `${choice} ❌`
                : choice;

          return (
            <button
              className={`choiceButton ${answered && isWrongUserAnswer ? "selected" : ""}`}
              key={index}
              onClick={() => handleAnswer(choice)}
            >
              {buttonText}
            </button>
          );
        })}
      </div>
    </article>
  );
};

export default Question;
