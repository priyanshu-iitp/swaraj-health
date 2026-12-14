
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios.js";
import "./register.css";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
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
    setSuccess(false);

    if (form.password !== form.confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    if (form.password.length < 8 || form.password.length > 72) {
      setMessage("Password must contain 8 to 72 characters.");
      return;
    }

    if (!agreeTerms) {
      setMessage("Please accept the Terms and Conditions.");
      return;
    }

    setLoading(true);

    try {
      const response = await API.post("/auth/register", {
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
      });

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      setSuccess(true);
      setMessage("Your account has been created successfully!");

      setTimeout(() => {
        navigate("/");
      }, 1200);

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-container">

        {/* Left Branding Section */}
        <div className="register-brand-panel">

          <Link to="/" className="register-brand">
            <span className="register-brand-icon">✚</span>
            <span>Swaraj <strong>Health</strong></span>
          </Link>

          <div className="register-brand-content">
            <span className="register-tag">
              YOUR HEALTH, OUR PRIORITY
            </span>

            <h1>
              A healthier
              <br />
              tomorrow starts
              <br />
              <span>with you.</span>
            </h1>

            <p>
              Create your account and experience simpler,
              smarter and more accessible healthcare.
              Your healthcare journey starts here.
            </p>

            <div className="register-benefits">

              <div className="register-benefit">
                <span>✓</span>
                Find trusted hospitals and doctors
              </div>

              <div className="register-benefit">
                <span>✓</span>
                Manage your healthcare journey
              </div>

              <div className="register-benefit">
                <span>✓</span>
                Access healthcare services in one place
              </div>

            </div>
          </div>

          <div className="register-brand-footer">
            © 2026 Swaraj Health. All rights reserved.
          </div>

        </div>

        {/* Registration Form */}
        <div className="register-form-panel">

          <div className="register-mobile-brand">
            <span className="register-brand-icon">✚</span>
            Swaraj <strong>Health</strong>
          </div>

          <div className="register-form-wrapper">

            <div className="register-heading">
              <span className="register-welcome">
                GET STARTED
              </span>

              <h2>Create your account</h2>

              <p>
                Fill in your details to join Swaraj Health.
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              {/* Full Name */}
              <div className="register-field">
                <label htmlFor="name">Full name</label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  maxLength={100}
                  autoComplete="name"
                  required
                />
              </div>

              {/* Email */}
              <div className="register-field">
                <label htmlFor="register-email">
                  Email address
                </label>

                <input
                  id="register-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

              {/* Phone */}
              <div className="register-field">
                <label htmlFor="phone">
                  Phone number <span>(Optional)</span>
                </label>

                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={form.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  maxLength={16}
                />
              </div>

              {/* Password */}
              <div className="register-field">
                <label htmlFor="register-password">
                  Password
                </label>

                <div className="register-password-wrapper">
                  <input
                    id="register-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Create a password"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    minLength={8}
                    maxLength={72}
                    required
                  />

                  <button
                    type="button"
                    className="register-show-password"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                <small>Use at least 8 characters.</small>
              </div>

              {/* Confirm Password */}
              <div className="register-field">
                <label htmlFor="confirm-password">
                  Confirm password
                </label>

                <div className="register-password-wrapper">
                  <input
                    id="confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Re-enter your password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    maxLength={72}
                    required
                  />

                  <button
                    type="button"
                    className="register-show-password"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Terms */}
              <label className="register-terms-option">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                />

                <span>
                  I agree to the{" "}
                  <Link to="/terms">Terms and Conditions</Link>
                  {" "}and{" "}
                  <Link to="/privacy">Privacy Policy</Link>.
                </span>
              </label>

              {/* Message */}
              {message && (
                <div
                  className={`register-message ${
                    success ? "success" : "error"
                  }`}
                  role="status"
                >
                  {message}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="register-submit"
                disabled={loading}
              >
                {loading ? "Creating account..." : "Create Account"}
                {!loading && <span>→</span>}
              </button>

            </form>

            <div className="register-divider">
              <span>ALREADY A MEMBER?</span>
            </div>

            <Link to="/login" className="register-login-link">
              Sign in to your account
            </Link>

            <p className="register-bottom-note">
              Your information is used to create and manage
              your Swaraj Health account.
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}
