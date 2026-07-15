
import React from "react";
import ReactDOM from "react-dom";
import App from "./App"; // Import the main App component
import "./index.css"; // Import global styles

// Render the App component to the root element
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
