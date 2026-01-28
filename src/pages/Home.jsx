import React, { useEffect, useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";
import AnimatedChatbot from "../components/AnimatedChatbot";

export default function Home() {
  const [topics, setTopics] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchTopics = async () => {
      try {
        const res = await api.get("/topics/");
        setTopics(res.data);
      } catch (err) {
        console.error("Topics load error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTopics();
  }, [navigate]);

  useEffect(() => {
    console.log("TOPICS FROM API:", topics);
  }, [topics]);

  if (loading) return <div className="loader"></div>;

  return (
    <div>
      <h1 className="home-title">Learn Python Full Stack</h1>
      <p className="home-subtitle">
        HTML • CSS • JS • Bootstrap • React • Python • Django • MySQL
      </p>

      <input
        className="search-input"
        placeholder="Search topics…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="topic-grid">
        {topics
          .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()))
          .map((topic) => (
            <div
              key={topic.id}
              className="topic-card"
              onClick={() => navigate(`/topic/${topic.slug}`)}
            >
              <img
                src={topic.image ? topic.image : "/default-topic.png"}
                alt={topic.title}
                className="topic-image"
                onError={(e) => {
                  e.currentTarget.src = "/default-topic.png";
                }}
              />

              <h3 className="topic-title">{topic.title}</h3>

              <p>{topic.description?.slice(0, 120)}…</p>
            </div>
          ))}
      </div>

      <AnimatedChatbot />
    </div>
  );
}

// import React, { useEffect, useState } from "react";
// import api from "../api/api";
// import { Link, useNavigate } from "react-router-dom";
// import AnimatedChatbot from "../components/AnimatedChatbot";

// export default function Home() {
//   const [topics, setTopics] = useState([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const token = localStorage.getItem("access_token");
//     if (!token) {
//       navigate("/login");
//       return;
//     }

//     const fetchTopics = async () => {
//       try {
//         // FIXED ENDPOINT
//         const res = await api.get("/topics/");
//         setTopics(res.data);
//       } catch (err) {
//         console.log("Topics load error:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchTopics();
//   }, [navigate]);

//   if (loading) return <div className="loader"></div>;

//   return (
//     <div>
//       <h1 className="home-title">Learn Python Full Stack</h1>
//       <p className="home-subtitle">
//         HTML • CSS • JS • Bootstrap • React • Python • Django • MySQL
//       </p>

//       <input
//         className="search-input"
//         placeholder="Search topics…"
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <div className="topic-grid">
//         {topics
//           .filter((t) =>
//             t.title.toLowerCase().includes(search.toLowerCase())
//           )
//           .map((topic) => (
//             <Link key={topic.id} to={`/topic/${topic.slug}`} className="topic-card">
//               <h3>{topic.title}</h3>
//               <p>{topic.description?.slice(0, 130)}...</p>
//             </Link>
//           ))}
//       </div>

//       <AnimatedChatbot />
//     </div>
//   );
// }
