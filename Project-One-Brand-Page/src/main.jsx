// main.jsx file is created because this is where the React app connects to the webpage   // this file is the starting point of the whole React project

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
