import Question from "./pages/Question";
import Header from "./components/Header";
import Nav from "./components/Nav";
import Congrats from "./pages/Congrats";
import useQuestionContext from "./context/useQuestionContext";
import { useEffect } from "react";

import { useStoreState, useStoreActions } from "easy-peasy";

function App() {
  const loadQuestions = useStoreActions((actions) => actions.loadQuestions);
  const getQuestionByNo = useStoreState((state) => state.getQuestionByNo);
  const error = useStoreState((state) => state.error);
  const isLoading = useStoreState((state) => state.isLoading);
  const answeredAll = useStoreState((state) => state.answeredAll);

  useEffect(() => {
    loadQuestions();
  }, []);

  const question = getQuestionByNo();

  return (
    <div className="App">
      {!answeredAll ? (
        <>
          <Header />
          <main>
            {isLoading && <p>Loading...</p>}
            {error && <p>{error}</p>}
            {question && (
              <>
                <Nav />
                <Question question={question} />
              </>
            )}
          </main>
        </>
      ) : (
        <Congrats />
      )}
    </div>
  );
}

export default App;
