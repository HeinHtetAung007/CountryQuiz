import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./css/Main.css";
import App from "./App.jsx";
import { QuestionProvider } from "./context/QuestionContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QuestionProvider>
      <App />
    </QuestionProvider>
  </StrictMode>,
);
