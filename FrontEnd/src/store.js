import { createStore, computed, action, thunk } from "easy-peasy";
import { getCountryData } from "./api/getCountryData";
import { getQuestions } from "./api/getQuestions";

export default createStore({
  questions: [],
  setQuestions: action((state, payload) => {
    state.questions = payload;
  }),
  questionNo: "1",
  setQuestionNo: action((state, payload) => {
    state.questionNo = payload;
  }),
  isLoading: true,
  setIsLoading: action((state, payload) => {
    state.isLoading = payload;
  }),
  error: null,
  setError: action((state, payload) => {
    state.error = payload;
  }),
  userAnswers: [],
  setUserAnswers: action((state, payload) => {
    state.userAnswers = payload;
  }),
  isAnswered: computed((state) => {
    return (id) => state.userAnswers.some((answer) => answer.id == id);
  }),
  decideAnswer: computed((state) => {
    return (id) => {
      const userAnswer = state.userAnswers.find((answer) => answer.id == id);
      const correctAnswer = state.questions.find(
        (question) => question.id == id,
      ).answer;

      return userAnswer?.answer == correctAnswer;
    };
  }),
  loadQuestions: thunk(async (actions) => {
    try {
      actions.setIsLoading(true);
      const countryData = await getCountryData();
      const generatedQuestions = getQuestions(countryData);
      actions.setQuestions(generatedQuestions);
      actions.setError(null);
    } catch (err) {
      actions.setError(err.message);
    } finally {
      actions.setIsLoading(false);
    }
  }),
  getQuestionByNo: computed((state) => {
    return () =>
      state.questions.find((question) => question.id == state.questionNo);
  }),
  answeredAll: computed((state) => {
    return (
      state.questions.length == state.userAnswers.length &&
      state.questions.length > 0
    );
  }),
  calculateScore: computed((state) => {
    let score = 0;
    state.userAnswers.forEach((answer) => {
      const question = state.questions.find(
        (question) => question.id == answer.id,
      );

      if (question && answer.answer == question.answer) {
        score += 1;
      }
    });
    return score;
  }),
});
