import React, { useEffect, useState } from "react";
import api from "../api/api";
import { useParams } from "react-router-dom";

export default function Quiz() {
  const { slug } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get(`/quizzes/${slug}/`);
        setQuiz(res.data);
      } catch (err) {
        console.error("Quiz fetch error:", err);
      }
    })();
  }, [slug]);  // ✅ FIXED

  const handleSelect = (questionId, option) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }));
  };

  const submitQuiz = async () => {
    try {
      const res = await api.post(`/quizzes/submit/${slug}/`, {
        answers: answers,
      });
      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert("Error submitting quiz.");
    }
  };

  if (!quiz) return <h3>Loading quiz...</h3>;

  if (result) {
    return (
      <div className="container mt-4">
        <h2>Quiz Completed!</h2>
        <h4>Your Score: {result.score} / {result.out_of}</h4>
        <button className="btn btn-primary mt-3" onClick={() => window.location.reload()}>
          Retake Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2>{quiz.title}</h2>
      <hr />

      {quiz.questions.map((q) => (
        <div key={q.id} className="card p-3 mb-3">
          <h5>{q.text}</h5>

          <label>
            <input
              type="radio"
              name={`q-${q.id}`}
              onChange={() => handleSelect(q.id, "A")}
              checked={answers[q.id] === "A"}
            />{" "}
            {q.option_a}
          </label>

          <br />

          <label>
            <input
              type="radio"
              name={`q-${q.id}`}
              onChange={() => handleSelect(q.id, "B")}
              checked={answers[q.id] === "B"}
            />{" "}
            {q.option_b}
          </label>

          {q.option_c && (
            <>
              <br />
              <label>
                <input
                  type="radio"
                  name={`q-${q.id}`}
                  onChange={() => handleSelect(q.id, "C")}
                  checked={answers[q.id] === "C"}
                />{" "}
                {q.option_c}
              </label>
            </>
          )}

          {q.option_d && (
            <>
              <br />
              <label>
                <input
                  type="radio"
                  name={`q-${q.id}`}
                  onChange={() => handleSelect(q.id, "D")}
                  checked={answers[q.id] === "D"}
                />{" "}
                {q.option_d}
              </label>
            </>
          )}
        </div>
      ))}

      <button className="btn btn-success w-100" onClick={submitQuiz}>
        Submit Quiz
      </button>
    </div>
  );
}
