import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles/main.css";
import "bootstrap/dist/css/bootstrap.min.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);










// import React from "react";
// import { createRoot } from "react-dom/client";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./styles/main.css";
// import App from "./App";
// import Login from "./pages/Login";
// import Signup from "./pages/SignUp";
// import Home from "./pages/Home";
// import Topic from "./pages/Topic";
// import Quiz from "./pages/Quiz";

// createRoot(document.getElementById("root")).render(
//   <BrowserRouter>
//     <Routes>
//       <Route path="/" element={<App />}>
//         <Route index element={<Home />} />
//         <Route path="login" element={<Login />} />
//         <Route path="signup" element={<Signup />} />
//         <Route path="topic/:slug" element={<Topic />} />
//         <Route path="quiz/:id" element={<Quiz />} />
//       </Route>
//     </Routes>
//   </BrowserRouter>
// );
