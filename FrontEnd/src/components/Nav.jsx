import useQuestionContext from "../context/useQuestionContext";
import "../css/Nav.css";

const Nav = ({ questions, setQuestionNo, questionNo }) => {
  const { isAnswered } = useQuestionContext();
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
