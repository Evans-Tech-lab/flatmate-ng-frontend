import React, { useState } from "react";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M21.8 12.23c0-.68-.06-1.36-.18-2.01H12v3.8h5.51a4.71 4.71 0 0 1-2.04 3.09v2.57h3.3c1.93-1.78 3.03-4.4 3.03-7.45Z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.76 0 5.08-.91 6.77-2.48l-3.3-2.57c-.92.62-2.09.99-3.47.99-2.67 0-4.93-1.8-5.74-4.22H2.84v2.65A10.22 10.22 0 0 0 12 22Z"
      />
      <path
        fill="#FBBC05"
        d="M6.26 13.72a6.14 6.14 0 0 1 0-3.44V7.63H2.84a10.22 10.22 0 0 0 0 8.74l3.42-2.65Z"
      />
      <path
        fill="#EA4335"
        d="M12 6.06c1.5 0 2.85.52 3.91 1.53l2.93-2.93A9.77 9.77 0 0 0 12 2a10.22 10.22 0 0 0-9.16 5.63l3.42 2.65c.81-2.42 3.07-4.22 5.74-4.22Z"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        fill="#111827"
        d="M16.72 12.7c-.02-2.15 1.76-3.19 1.84-3.24-1-1.47-2.57-1.67-3.12-1.69-1.33-.14-2.6.79-3.27.79-.68 0-1.73-.77-2.85-.75-1.46.02-2.82.85-3.57 2.16-1.53 2.65-.39 6.57 1.09 8.72.73 1.05 1.59 2.23 2.73 2.19 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.71.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.12.84-1.22 1.18-2.41 1.2-2.47-.03-.01-2.31-.89-2.33-3.45ZM14.54 6.27c.6-.73 1.01-1.75.9-2.77-.87.04-1.93.58-2.55 1.31-.55.64-1.04 1.68-.91 2.68.97.08 1.96-.49 2.56-1.22Z"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        fill="#1877F2"
        d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z"
      />
    </svg>
  );
}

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

    if (errorMessage) {
      setErrorMessage("");
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.email.trim() || !formData.password) {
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

        <form onSubmit={handleSubmit} className="signin-form" noValidate>
          <div className="signin-input-group">
            <label htmlFor="email">Email</label>

            <div className="signin-input-wrapper">
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <span className="signin-icon" aria-hidden="true">
                ✉
              </span>
            </div>
          </div>

          <div className="signin-input-group">
            <label htmlFor="password">Password</label>

            <div className="signin-input-wrapper">
              <input
                id="password"
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <span className="signin-icon" aria-hidden="true">
                🔒
              </span>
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

          {errorMessage && <p className="signin-error">{errorMessage}</p>}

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
              <GoogleIcon />
            </button>

            <button
              type="button"
              aria-label="Continue with Apple"
              onClick={() => onSocialAuth?.("apple")}
            >
              <AppleIcon />
            </button>

            <button
              type="button"
              aria-label="Continue with Facebook"
              onClick={() => onSocialAuth?.("facebook")}
            >
              <FacebookIcon />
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