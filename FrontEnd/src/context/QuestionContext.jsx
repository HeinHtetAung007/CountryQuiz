import { useState, useEffect } from "react";
import { getCountryData } from "../api/getCountryData";
import { getQuestions } from "../api/getQuestions";
import { QuestionContext } from "./useQuestionContext";

export const QuestionProvider = ({ children }) => {
  const [questions, setQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userAnswers, setUserAnswers] = useState([]);

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        setIsLoading(true);
        const countryData = await getCountryData();
        const generatedQuestions = getQuestions(countryData);
        console.log(generatedQuestions);
        setQuestions(generatedQuestions);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadQuestions();
  }, []);

  const isAnswered = (id) => {
    return userAnswers.some((answer) => answer.id == id);
  };

  const decideAnswer = (id) => {
    const userAnswer = userAnswers.find((answer) => answer.id == id);
    const correctAnswer = questions.find(
      (question) => question.id == id,
    ).answer;

    return userAnswer?.answer == correctAnswer;
  };

  const calculateScore = () => {
    let score = 0;
    userAnswers.forEach((answer) => {
      const question = questions.find((question) => question.id == answer.id);

      if (
        question &&
        answer.answer == question.answer
      ) {
        score += 1;
      }
    });
    return score;
  };

  const value = {
    questions,
    isLoading,
    error,
    isAnswered,
    decideAnswer,
    userAnswers,
    setUserAnswers,
    calculateScore,
  };

  return (
    <QuestionContext.Provider value={value}>
      {children}
    </QuestionContext.Provider>
  );
};
