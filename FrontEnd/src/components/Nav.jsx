import useQuestionContext from "../context/useQuestionContext";
import "../css/Nav.css";
import { useStoreState, useStoreActions } from "easy-peasy";

const Nav = () => {
  const questions = useStoreState((state) => state.questions);
  const questionNo = useStoreState((state) => state.questionNo);
  const isAnswered = useStoreState((state) => state.isAnswered);

  const setQuestionNo = useStoreActions((actions) => actions.setQuestionNo);

  const handleNavigation = (id) => {
    setQuestionNo(id);
  };
  return (
    <nav className="navBar">
      <div className="navBtns">
        {questions.map((question) => (
          <button
            className={`navBtn ${isAnswered(question.id) ? "selected" : question.id == questionNo && "selected"}`}
            key={question.id}
            onClick={() => handleNavigation(question.id)}
          >
            {question.id}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Nav;
