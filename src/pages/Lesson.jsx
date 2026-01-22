import React, { useEffect, useState } from "react";
import api from "../api/api";
import { useParams, Link } from "react-router-dom";

export default function Lesson() {
  const { slug } = useParams();
  const [topic, setTopic] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get(`/topics/${slug}/`);
        setTopic(res.data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, [slug]);

  if (!topic) return <h3>Loading topic...</h3>;

  return (
    <div className="container mt-4">
      <h2>{topic.title}</h2>
      <p>{topic.description}</p>
      <hr />

      <h3>Lessons</h3>
      {topic.lessons.length === 0 && <p>No lessons available.</p>}

      {topic.lessons.map((lesson) => (
        <div key={lesson.id} className="card p-3 mb-3">
          <h5>{lesson.title}</h5>
          <Link className="btn btn-secondary" to={`/lesson/${lesson.id}`}>
            View Lesson
          </Link>
        </div>
      ))}

      <h3 className="mt-4">Quizzes</h3>

      {topic.quizzes?.length === 0 && <p>No quizzes available.</p>}

      {topic.quizzes?.map((quiz) => (
        <div key={quiz.id} className="card p-3 mb-3">
          <h5>{quiz.title}</h5>
          <p>Total Marks: {quiz.total_marks}</p>
          <Link className="btn btn-success" to={`/quiz/${topic.slug}`}>
            Start Quiz
          </Link>
        </div>
      ))}
    </div>
  );
}
