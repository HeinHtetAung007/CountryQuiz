import Question from "./pages/Question";
import Header from "./components/Header";
import Nav from "./components/Nav";
import Congrats from "./pages/Congrats";
import useQuestionContext from "./context/useQuestionContext";
import { useState } from "react";

function App() {
  const [questionNo, setQuestionNo] = useState("1");
  const { questions, error, isLoading, userAnswers } = useQuestionContext();
  const question = questions?.find((question) => question.id == questionNo);
  const answeredAll =
    userAnswers.length == questions.length && questions.length > 0;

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
                <Nav
                  questionNo={questionNo}
                  setQuestionNo={setQuestionNo}
                  questions={questions}
                />
                <Question question={question} />
              </>
            )}
          </main>
        </>
      ) : (
        <Congrats />
      )}

      {/* <Congrats /> */}
    </div>
  );
}

export default App;
