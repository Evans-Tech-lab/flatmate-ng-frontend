import { useState } from "react";

function OTP({ onBack, onVerify }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!/^\d{6}$/.test(code)) {
      setError("Enter the 6-digit verification code.");
      return;
    }

    if (!onVerify) {
      setError("OTP verification is not connected yet.");
      return;
    }

    setError("");
    onVerify(code);
  }

  return (
    <main className="otp-wrapper">
      <section className="otp-card" aria-labelledby="otp-title">
        <button className="otp-back-button" type="button" onClick={onBack}>
          <span aria-hidden="true">‹</span> Back
        </button>

        <div className="otp-content">
          <div className="otp-icon" aria-hidden="true">✉</div>
          <h1 id="otp-title">Verify your email</h1>
          <p>Enter the 6-digit verification code to continue.</p>

          <form className="otp-form" onSubmit={handleSubmit}>
            <label htmlFor="verification-code">Verification code</label>
            <input
              id="verification-code"
              name="verificationCode"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]{6}"
              maxLength={6}
              placeholder="000000"
              value={code}
              onChange={(event) => {
                setCode(event.target.value.replace(/\D/g, "").slice(0, 6));
                setError("");
              }}
              required
            />

            {error && <p className="otp-error" role="alert">{error}</p>}

            <button type="submit" className="otp-verify-button">
              Verify OTP
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default OTP;
