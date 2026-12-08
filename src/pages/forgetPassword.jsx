import React, { useState } from "react";

function ForgotPassword({ onBack, onSendEmail }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    try {
      setError("");
      setStatus("sending");

      if (!onSendEmail) {
        throw new Error("Password reset service is not connected.");
      }

      await onSendEmail(email);
      setStatus("sent");

    } catch (err) {
      setStatus("idle");
      setError(err.message || "Unable to send email. Try again.");
    }
  };

  return (
    <div className="forgot-wrapper">
      <div className="forgot-card">

        {/* Header */}
        <div className="forgot-header">
          <button
            className="back-button"
            onClick={onBack}
            type="button"
          >
            ‹
          </button>

          <h2>Forgot Password</h2>
          <div className="header-space"></div>
        </div>

        {/* Main Content */}
        <div className="forgot-content">

          <div className="forgot-heading">
            <h3>Forgot your password?</h3>
            <p>
              Everybody forgets sometimes, Lets Get you a
              <br />
              new password.
            </p>
          </div>

          {/* Email Form */}
          <form onSubmit={handleSubmit}>

            <div className="forgot-input-group">
              <label htmlFor="forgot-email">Email</label>

              <div className="forgot-input-wrapper">
                <input
                  type="email"
                  id="forgot-email"
                  placeholder="TundeAdebanjo@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={status !== "idle"}
                />

                <span className="email-icon">✉</span>
              </div>

              <small>
                Please enter your email to reset your password
              </small>
            </div>

            {error && (
              <p className="forgot-error">{error}</p>
            )}

            {/* Sending / Success Status */}
            {status !== "idle" && (
              <div className="forgot-status">

                {status === "sending" ? (
                  <>
                    <div className="loading-spinner"></div>
                    <p>Sending Email...</p>
                  </>
                ) : (
                  <>
                    <div className="success-icon">✓</div>
                    <p>Email Sent</p>
                  </>
                )}

              </div>
            )}

            {/* Send Email Button */}
            <button
              type="submit"
              className="send-email-button"
              disabled={status !== "idle"}
            >
              Send Email
            </button>

          </form>

        </div>

      </div>
    </div>
  );
}

export default ForgotPassword;