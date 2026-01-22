import React, { useEffect, useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Topic() {
  const [topics, setTopics] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTopics = async () => {
      try {
        const res = await api.get("/topics/");
        setTopics(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchTopics();
  }, []);

  return (
    <div className="topic-container">
      <h2 className="page-title">Available Topics</h2>

      <div className="topic-grid">
        {topics.map((topic) => (
          <div key={topic.id} className="topic-card">
            <img
              src={topic.image || "/default-topic.png"}
              alt={topic.title}
              className="topic-image"
              onError={(e) => {
                e.currentTarget.src = "/default-topic.png";
              }}
            />

            <h3 className="topic-title">{topic.title}</h3>

            <p>{topic.description}</p>

            <div style={{ marginTop: "15px" }}>
              <button
                className="quiz-start-btn"
                onClick={() => navigate(`/topic/${topic.slug}`)}
              >
                View Details
              </button>

              <button
                className="quiz-start-btn"
                style={{ marginLeft: "10px" }}
                onClick={() => navigate(`/topic/${topic.slug}/quiz`)}
              >
                Take Quiz
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
