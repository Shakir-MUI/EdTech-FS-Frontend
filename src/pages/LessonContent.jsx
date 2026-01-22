import React, { useEffect, useState, useRef } from "react";
import api from "../api/api";
import { useParams, useNavigate, Link } from "react-router-dom";
import hljs from "highlight.js";
import "highlight.js/styles/github-dark.min.css";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function LessonContent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const contentRef = useRef(null);

  const [lesson, setLesson] = useState(null);
  const [allLessons, setAllLessons] = useState([]);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  );

  // Voice Reading State
  const [isReading, setIsReading] = useState(false);
  const [speech, setSpeech] = useState(null);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get(`/lessons/${id}/`);
        setLesson(res.data);
        setAllLessons(res.data.topic.lessons);

        // Stop reading when lesson changes
        stopReading();
      } catch (err) {
        console.error(err);
      }
    })();
  }, [id]);

  // Syntax Highlighting
  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.querySelectorAll("pre code").forEach((block) => {
        hljs.highlightElement(block);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }, [lesson]);

  // Identify current, previous, next lesson
  const currentIndex = allLessons.findIndex((l) => l.id === Number(id));
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

  // Dark Mode Toggle
  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem("darkMode", newMode);
  };

  // ⭐ Speech Functions

  const startReading = () => {
    if (!lesson) return;

    stopReading(); // stop any previous speech

    const textContent = contentRef.current?.innerText || "";
    const utterance = new SpeechSynthesisUtterance(textContent);
    utterance.rate = speed;

    // ⭐ AUTO-SCROLL SETTINGS
    let scrollAmount = 0.8; // lower → slower scroll, higher → faster
    if (speed === 1.3) scrollAmount = 1.2;
    if (speed >= 1.6) scrollAmount = 1.5;

    // Fires at every spoken word
    utterance.onboundary = (event) => {
      if (event.name === "word") {
        document
          .getElementById("lessonScrollArea")
          .querySelector(".scroll-container")
          .scrollBy({
            top: scrollAmount,
            behavior: "smooth",
          });
      }
    };

    utterance.onend = () => {
      setIsReading(false);

      // Auto-advance when finished
      if (nextLesson) {
        setTimeout(() => {
          navigate(`/lesson/${nextLesson.id}`);
        }, 1200);
      }
    };

    setSpeech(utterance);
    window.speechSynthesis.speak(utterance);
    setIsReading(true);
  };

  const pauseReading = () => {
    window.speechSynthesis.pause();
    setIsReading(false);
  };

  const resumeReading = () => {
    window.speechSynthesis.resume();
    setIsReading(true);
  };

  const stopReading = () => {
    window.speechSynthesis.cancel();
    setIsReading(false);

    // Optional: scroll back slightly on stop
    window.scrollBy({ top: -50, behavior: "smooth" });
  };

  const changeSpeed = (value) => {
    setSpeed(value);

    if (isReading) {
      startReading(); // restart at new speed
    }
  };

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft" && prevLesson) {
        navigate(`/lesson/${prevLesson.id}`);
      }
      if (e.key === "ArrowRight" && nextLesson) {
        navigate(`/lesson/${nextLesson.id}`);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [prevLesson, nextLesson, navigate]);

  if (!lesson) return <h3>Loading lesson...</h3>;

  // Sidebar search filter
  const filteredLessons = allLessons.filter((l) =>
    l.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={`lesson-layout ${darkMode ? "dark-mode" : ""}`}>
      {/* Sidebar */}
      <aside className="lesson-sidebar">
        <div className="d-flex justify-content-between align-items-center">
          <h4>{lesson.topic.title}</h4>

          {/* Dark Mode Toggle */}
          <button className="dark-toggle-btn" onClick={toggleDarkMode}>
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>

        <input
          type="text"
          className="lesson-search"
          placeholder="Search lessons..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <hr />

        <div className="lesson-list">
          {filteredLessons.map((l) => (
            <div
              key={l.id}
              className={`lesson-item ${
                l.id === Number(id) ? "active-lesson" : ""
              }`}
              onClick={() => navigate(`/lesson/${l.id}`)}
            >
              {l.order}. {l.title}
            </div>
          ))}
        </div>

        <Link
          to={`/topic/${lesson.topic.slug}`}
          className="btn btn-secondary mt-3"
        >
          Back to Topic
        </Link>
      </aside>

      {/* MAIN CONTENT */}
      <main className="lesson-content" id="lessonScrollArea">
        <h2>{lesson.title}</h2>

        {/* 🔊 Voice Reading Controls */}
        <div className="voice-controls">
          {!isReading ? (
            <button className="btn btn-success" onClick={startReading}>
              🔊 Start Reading
            </button>
          ) : (
            <button className="btn btn-warning" onClick={pauseReading}>
              ⏸ Pause
            </button>
          )}

          <button className="btn btn-info" onClick={resumeReading}>
            ▶ Resume
          </button>

          <button className="btn btn-danger" onClick={stopReading}>
            ⛔ Stop
          </button>

          <select
            className="speed-select"
            value={speed}
            onChange={(e) => changeSpeed(parseFloat(e.target.value))}
          >
            <option value="0.8">Slow</option>
            <option value="1">Normal</option>
            <option value="1.3">Fast</option>
            <option value="1.6">Very Fast</option>
          </select>
        </div>

        {/* Navigation Buttons */}
        <div className="d-flex justify-content-between mt-3 mb-4">
          <button
            className="btn btn-outline-primary"
            onClick={() => navigate(`/lesson/${prevLesson?.id}`)}
            disabled={!prevLesson}
          >
            ← Previous
          </button>

          <button
            className="btn btn-primary"
            onClick={() => navigate(`/lesson/${nextLesson?.id}`)}
            disabled={!nextLesson}
          >
            Next →
          </button>
        </div>

        <hr />

        <button
          className="back-to-top"
          onClick={() => {
            document
              .getElementById("lessonScrollArea")
              .querySelector(".scroll-container")
              .scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          ↑
        </button>

        <div ref={contentRef} className="lesson-html scroll-container">
          <ReactMarkdown
            children={lesson.content}
            remarkPlugins={[remarkGfm]}
            components={{
              code({ inline, className, children, ...props }) {
                return !inline ? (
                  <pre>
                    <code className={className} {...props}>
                      {children}
                    </code>
                  </pre>
                ) : (
                  <code className={className} {...props}>
                    {children}
                  </code>
                );
              },
            }}
          />
        </div>
      </main>
    </div>
  );
}
