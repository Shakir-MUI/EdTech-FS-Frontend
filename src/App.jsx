import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/SignUp";
import Topic from "./pages/Topic";          // topic list
import Lesson from "./pages/Lesson";        // topic detail
import LessonContent from "./pages/LessonContent"; // NEW
import Quiz from "./pages/Quiz";

export default function App() {
  return (
    <>
      <Navbar />
      <div className="container" style={{ paddingTop: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Topic detail */}
          <Route path="/topic/:slug" element={<Lesson />} />

          {/* ACTUAL lesson page */}
          <Route path="/lesson/:id" element={<LessonContent />} />

          <Route path="/quiz/:slug" element={<Quiz />} />

        </Routes>
      </div>
    </>
  );
}





















// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/SignUp";
// import Topic from "./pages/Topic";
// import Lesson from "./pages/Lesson";
// import Quiz from "./pages/Quiz";

// export default function App() {
//   return (
//     <>
//       <Navbar />
//       <div className="container" style={{ paddingTop: "20px" }}>
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
//           <Route path="/topic/:slug" element={<Topic />} />
//           <Route path="/lesson/:id" element={<Lesson />} />
//           <Route path="/quiz/:id" element={<Quiz />} />
//         </Routes>
//       </div>
//     </>
//   );
// }










// // import React from "react";
// // import { Outlet, Link } from "react-router-dom";
// // import Navbar from "./components/Navbar";

// // export default function App() {
// //   return (
// //     <>
// //       <Navbar />
// //       <div className="container py-4">
// //         <Outlet />
// //       </div>
// //     </>
// //   );
// // }
