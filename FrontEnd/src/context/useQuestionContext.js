import { createContext, useContext } from "react";

export const QuestionContext = createContext();

export default function useQuestionContext() {
  return useContext(QuestionContext);
}
