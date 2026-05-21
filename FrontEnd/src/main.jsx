import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./css/Main.css";
import App from "./App.jsx";
import { QuestionProvider } from "./context/QuestionContext.jsx";
import { StoreProvider } from "easy-peasy";
import store from "./store.js";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <StoreProvider store={store}>
      <App />
    </StoreProvider>
  </StrictMode>,
);
