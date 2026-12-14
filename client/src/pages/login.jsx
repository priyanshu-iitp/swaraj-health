
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios.js";
import "./login.css";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await API.post("/auth/login", form);

      const storage = rememberMe ? localStorage : sessionStorage;

      storage.setItem("token", response.data.token);
      storage.setItem("user", JSON.stringify(response.data.user));

      setSuccess(true);
      setMessage("Login successful! Redirecting...");

      setTimeout(() => navigate("/patient/dashboard"), 1000);

    } catch (error) {
      setSuccess(false);
      setMessage(
        error.response?.data?.message ||
        "Unable to login. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <div className="login-container">

        {/* Left Branding Section */}
        <div className="login-brand-panel">

          <Link to="/" className="login-brand">
            <span className="brand-icon">✚</span>
            <span>Swaraj <strong>Health</strong></span>
          </Link>

          <div className="brand-content">
            <span className="brand-tag">YOUR HEALTH, OUR PRIORITY</span>

            <h1>
              Healthcare that
              <br />
              puts <span>you first.</span>
            </h1>

            <p>
              Access trusted healthcare services, connect with
              doctors, discover hospitals and manage your health
              journey — all in one place.
            </p>

            <div className="brand-features">
              <div className="brand-feature">
                <span>✓</span>
                Trusted healthcare access
              </div>

              <div className="brand-feature">
                <span>✓</span>
                Easy doctor appointments
              </div>

              <div className="brand-feature">
                <span>✓</span>
                Healthcare information in one place
              </div>
            </div>
          </div>

          <div className="brand-footer">
            © 2026 Swaraj Health. All rights reserved.
          </div>
        </div>

        {/* Right Login Section */}
        <div className="login-form-panel">

          <div className="login-mobile-brand">
            <span className="brand-icon">✚</span>
            Swaraj <strong>Health</strong>
          </div>

          <div className="login-form-wrapper">

            <div className="login-heading">
              <span className="welcome-label">WELCOME BACK</span>
              <h2>Sign in to your account</h2>
              <p>Enter your details to continue to Swaraj Health.</p>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="login-field">
                <label htmlFor="email">Email address</label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="login-field">
                <div className="password-label-row">
                  <label htmlFor="password">Password</label>
                  <Link to="/forgot-password">
                    Forgot password?
                  </Link>
                </div>

                <div className="password-input-wrapper">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="show-password"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <label className="remember-option">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>

              {message && (
                <div className={`login-message ${success ? "success" : "error"}`}>
                  {message}
                </div>
              )}

              <button
                type="submit"
                className="login-submit"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign in to your account"}
                {!loading && <span>→</span>}
              </button>

            </form>

            <div className="login-divider">
              <span>NEW TO SWARAJ HEALTH?</span>
            </div>

            <Link to="/register" className="create-account">
              Create a new account
            </Link>

            <p className="login-terms">
              By continuing, you agree to our
              {" "}<Link to="/terms">Terms of Service</Link>
              {" "}and{" "}
              <Link to="/privacy">Privacy Policy</Link>.
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}
