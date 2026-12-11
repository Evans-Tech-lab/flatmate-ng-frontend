import { useState, useEffect, useRef } from "react";
import "./SignUpSheet.css";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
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
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#111827"
        d="M16.72 12.7c-.02-2.15 1.76-3.19 1.84-3.24-1-1.47-2.57-1.67-3.12-1.69-1.33-.14-2.6.79-3.27.79-.68 0-1.73-.77-2.85-.75-1.46.02-2.82.85-3.57 2.16-1.53 2.65-.39 6.57 1.09 8.72.73 1.05 1.59 2.23 2.73 2.19 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.71.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.12.84-1.22 1.18-2.41 1.2-2.47-.03-.01-2.31-.89-2.33-3.45ZM14.54 6.27c.6-.73 1.01-1.75.9-2.77-.87.04-1.93.58-2.55 1.31-.55.64-1.04 1.68-.91 2.68.97.08 1.96-.49 2.56-1.22Z"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#1877F2"
        d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z"
      />
    </svg>
  );
}

function SignUpSheet({
  isOpen = true,
  onClose,
  onSubmit,
  onSocialAuth,
  onSwitchToSignIn,
  onOpenTerms,
  onOpenPrivacy,
}) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    acceptedTerms: false,
  });

  const [error, setError] = useState("");
  const backdropRef = useRef(null);

  useEffect(() => {
    if (isOpen && backdropRef.current) {
      backdropRef.current.scrollTop = 0;
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const passwordsMatch =
    formData.password.length > 0 &&
    formData.password === formData.confirmPassword;

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (error) setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.email.trim()) {
      setError("Please fill in your full name and email.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!formData.acceptedTerms) {
      setError("Please accept the Terms and Conditions to continue.");
      return;
    }

    setError("");
    if (onSubmit) {
      onSubmit(formData);
    }
  }

  return (
    <div
      ref={backdropRef}
      className="sheet-backdrop"
      onClick={() => {
        if (onClose) onClose();
      }}
    >
      <div
        className="sheet-container"
        role="dialog"
        aria-modal="true"
        aria-labelledby="signup-heading"
        onClick={(e) => e.stopPropagation()}
      >
        <h1 id="signup-heading" className="sheet-title">
          Sign Up
        </h1>

        <form className="sheet-form" onSubmit={handleSubmit} noValidate>
          <div className="field-group">
            <label htmlFor="fullName">Full name</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
            />
          </div>

          <div className="field-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="field-group">
            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="field-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Create password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <div className="field-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="Confirm password"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            {passwordsMatch && (
              <span className="password-match">✓ Password match!</span>
            )}
          </div>

          <label className="terms-row">
            <input
              type="checkbox"
              name="acceptedTerms"
              checked={formData.acceptedTerms}
              onChange={handleChange}
            />
            <span>
              Accept{" "}
              <button
                type="button"
                className="inline-link"
                onClick={() => onOpenTerms && onOpenTerms()}
              >
                Terms
              </button>{" "}
              and{" "}
              <button
                type="button"
                className="inline-link"
                onClick={() => onOpenPrivacy && onOpenPrivacy()}
              >
                Conditions
              </button>
            </span>
          </label>

          {error && <p className="sheet-error">{error}</p>}

          <button type="submit" className="signup-btn">
            Sign Up
          </button>
        </form>

        <div className="social-divider">
          <span>Or continue with</span>
        </div>

        <div className="social-icons">
          <button
            type="button"
            className="social-icon-btn google-btn"
            aria-label="Continue with Google"
            onClick={() => onSocialAuth && onSocialAuth("google")}
          >
            <GoogleIcon />
          </button>
          <button
            type="button"
            className="social-icon-btn apple-btn"
            aria-label="Continue with Apple"
            onClick={() => onSocialAuth && onSocialAuth("apple")}
          >
            <AppleIcon />
          </button>
          <button
            type="button"
            className="social-icon-btn facebook-btn"
            aria-label="Continue with Facebook"
            onClick={() => onSocialAuth && onSocialAuth("facebook")}
          >
            <FacebookIcon />
          </button>
        </div>

        <p className="signin-footer">
          Already have an account?{" "}
          <button
            type="button"
            className="signin-link"
            onClick={() => onSwitchToSignIn && onSwitchToSignIn()}
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
}

export default SignUpSheet;