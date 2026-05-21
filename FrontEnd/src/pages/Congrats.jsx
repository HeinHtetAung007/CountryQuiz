import "../css/Congrats.css";
import congratsImg from "../resources/congrats.png";
import { useStoreState } from "easy-peasy";

const Congrats = () => {
  const calculateScore = useStoreState((state) => state.calculateScore);

  return (
    <main className="congrats">
      <img src={congratsImg} alt="" />
      <h1>Congrats! You completed the quiz.</h1>
      <p>You answered {calculateScore}/10 correctly</p>
      <button onClick={() => window.location.reload()}>Play Again</button>
    </main>
  );
};

export default Congrats;
