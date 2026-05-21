import "../css/Header.css";
import { useStoreState, useStoreActions } from "easy-peasy";

const Header = () => {
  const calculateScore = useStoreState((state) => state.calculateScore);

  return (
    <header>
      <h1>Country Quiz</h1>
      <div className="scoreDisplay">🏆 {calculateScore}/10 Points</div>
    </header>
  );
};

export default Header;
