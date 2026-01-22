import React, { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr("");

    if (password !== password2) {
      setErr("Passwords do not match");
      return;
    }

    try {
      // Register the user
      await api.post("/auth/register/", {
        username,
        email,
        password,
        password2,
      });

      // Auto-login (backend accepts email OR username)
      const loginRes = await api.post("/auth/login/", {
        username,
        password,
      });

      localStorage.setItem("access_token", loginRes.data.access);
      localStorage.setItem("refresh_token", loginRes.data.refresh);

      navigate("/");
    } catch (e) {
      if (e.response?.data) {
        const serverErrors = Object.values(e.response.data)
          .flat()
          .join(" ");
        setErr(serverErrors);
      } else {
        setErr("Signup failed. Please try again.");
      }
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card p-4 shadow-sm">
          <h3>Create Account</h3>

          <form onSubmit={submit}>
            <div className="mb-3">
              <input
                className="form-control"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <input
                className="form-control"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <input
                type="password"
                className="form-control"
                placeholder="Confirm Password"
                value={password2}
                onChange={(e) => setPassword2(e.target.value)}
              />
            </div>

            {err && <div className="alert alert-danger">{err}</div>}

            <button className="btn btn-primary w-100">Sign Up</button>
          </form>
        </div>
      </div>
    </div>
  );
}
