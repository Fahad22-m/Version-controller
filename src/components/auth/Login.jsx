import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../authContext";
import { Link } from "react-router-dom";

import "./auth.css";
import logo from "../../assets/github-mark-white.svg";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { setCurrentUser } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const res = await axios.post("https://freeware-realized-literally-solomon.trycloudflare.com/login", {
        email: email,
        password: password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.userId);

      setCurrentUser(res.data.userId);
      setLoading(false);

      window.location.href = "/";
    } catch (err) {
      console.error(err);
      alert("Signup Failed!");
      setLoading(false);
    } 
  };

  

return (
  <div className="signup-page container-fluid min-vh-100 d-flex flex-column justify-content-center align-items-center py-5">
    <div className="signup-container">
      <div className="text-center mb-4">
        <img
          src={logo}
          alt="GitHub Logo"
          width="55"
          height="55"
        />
      </div>

      <h2 className="signup-heading text-center mb-4">
        Sign In
      </h2>

      <form onSubmit={handleLogin} className="signup-card p-4">
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email address
          </label>
          <input
            id="email"
            type="email"
            className="form-control"
            placeholder="Enter email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            id="password"
            type="password"
            className="form-control"
            placeholder="Enter password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-success w-100"
          disabled={loading}
        >
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>

      <div className="signup-login-box mt-3">
        <span> New to GitHub ? </span>
        <Link to="/signup">Create an account</Link>
      </div>
    </div>
  </div>
);


};

export default Login;
