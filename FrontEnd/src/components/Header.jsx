import useQuestionContext from "../context/useQuestionContext";
import "../css/Header.css";

const Header = () => {
  const { calculateScore } = useQuestionContext();
  return (
    <header>
      <h1>Country Quiz</h1>
      <div className="scoreDisplay">🏆 {calculateScore()}/10 Points</div>
    </header>
  );
};

export default Header;
