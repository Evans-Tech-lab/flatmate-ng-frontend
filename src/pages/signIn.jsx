import React, { useState } from "react";

function SignIn({ onSubmit, onSocialAuth, onForgotPassword, onSwitchToSignUp }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrorMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.email || !formData.password) {
      setErrorMessage("Please fill in all fields.");
      return;
    }

    setErrorMessage("");

    if (onSubmit) {
      onSubmit(formData);
    }
  };

  return (
    <div className="signin-wrapper">
      <div className="signin-card">

        <h2 className="signin-title">Sign In</h2>

        <div className="welcome-section">
          <h3>Welcome Back!</h3>
          <p>Let's pick up where you left.</p>
        </div>

        <form onSubmit={handleSubmit} className="signin-form">

          <div className="signin-input-group">
            <label htmlFor="email">Email</label>

            <div className="signin-input-wrapper">
              <input
                id="email"
                type="email"
                name="email"
                placeholder="TundeAdebanjo@gmail.com"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <span className="signin-icon">✉</span>
            </div>
          </div>

          <div className="signin-input-group">
            <label htmlFor="password">Password</label>

            <div className="signin-input-wrapper">
              <input
                id="password"
                type="password"
                name="password"
                placeholder="••••••••••••"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <span className="signin-icon">🔒</span>
            </div>
          </div>

          <div className="forgot-password">
            <a
              href="#forgot-password"
              onClick={(event) => {
                event.preventDefault();
                onForgotPassword?.();
              }}
            >
              Forgot Password?
            </a>
          </div>

          {errorMessage && (
            <p className="signin-error">{errorMessage}</p>
          )}

          <button type="submit" className="signin-btn">
            Sign In
          </button>

        </form>

        <div className="signin-social-section">

          <p className="social-text">Or continue with</p>

          <div className="signin-social-icons">

            <button
              type="button"
              aria-label="Continue with Google"
              onClick={() => onSocialAuth?.("google")}
            >
              G
            </button>

            <button
              type="button"
              aria-label="Continue with Apple"
              onClick={() => onSocialAuth?.("apple")}
            >
              ●
            </button>

            <button
              type="button"
              aria-label="Continue with Facebook"
              onClick={() => onSocialAuth?.("facebook")}
            >
              f
            </button>

          </div>

        </div>

        <p className="signup-footer">
          Don't have an account?{" "}

          <a
            href="#signup"
            onClick={(event) => {
              event.preventDefault();
              onSwitchToSignUp?.();
            }}
          >
            Sign Up
          </a>
        </p>

      </div>
    </div>
  );
}

export default SignIn;