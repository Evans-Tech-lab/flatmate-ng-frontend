import { useState } from "react";
import "./SignUpSheet.css";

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

        {error && <p className="sheet-error">{error}</p>}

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
            G
          </button>
          <button
            type="button"
            className="social-icon-btn facebook-btn"
            aria-label="Continue with Facebook"
            onClick={() => onSocialAuth && onSocialAuth("facebook")}
          >
            f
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