import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import Parent from "./latihan/Parent.jsx";
import { CounterContextProvider } from "./context/counterContext.jsx";
// import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* ganti jadi <App /> untuk kembali ke halaman Finebank (router) */}
    <CounterContextProvider>
      <Parent />
    </CounterContextProvider>
  </React.StrictMode>,
);
