import React, { useState } from 'react';
import './ReportUserFlow.css';

const REPORT_REASONS = [
  'Fake profile',
  'Suspected scam',
  'Harrassment',
  'Inappropriate content',
  'Other',
];

export default function ReportUserFlow({ onBack, onDone }) {
  const [step, setStep] = useState('reason'); // 'reason' | 'details' | 'submitting' | 'submitted'
  const [selectedReason, setSelectedReason] = useState('');
  const [customReason, setCustomReason] = useState('');
  const [details, setDetails] = useState('');

  const effectiveReason =
    selectedReason === 'Other' && customReason.trim()
      ? customReason.trim()
      : selectedReason;

  const canContinue =
    selectedReason && (selectedReason !== 'Other' || customReason.trim().length > 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStep('submitting');
    setTimeout(() => {
      setStep('submitted');
    }, 1000);
  };

  if (step === 'submitted') {
    return (
      <div className="report-page">
        <div className="report-submitted-wrap">
          <div className="report-success-circle">
            <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00796b" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h2 className="report-submitted-title">Report Submitted</h2>
          <p className="report-submitted-desc">
            Thank you. Your reports help keep everyone safe, We will review your report shortly
          </p>
          <button type="button" className="btn-report-primary" onClick={onDone}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Done
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="report-page">
      <header className="report-header">
        <button
          type="button"
          className="report-back-btn"
          onClick={() => (step === 'details' ? setStep('reason') : onBack && onBack())}
          aria-label="Go back"
        >
          &#8249;
        </button>
        <h1 className="report-header-title">
          {step === 'reason' ? 'Report User' : 'Report Details'}
        </h1>
      </header>

      {step === 'reason' ? (
        <div className="report-body">
          <div className="report-intro">
            <h2>Why are you Reporting?</h2>
            <p>Select the reason that best applies</p>
          </div>

          <div className="report-reasons-list">
            {REPORT_REASONS.map((reason) => {
              const active = selectedReason === reason;
              return (
                <label
                  key={reason}
                  className={`report-reason-item ${active ? 'active' : ''}`}
                >
                  <input
                    type="radio"
                    name="reportReason"
                    value={reason}
                    checked={active}
                    onChange={() => setSelectedReason(reason)}
                  />
                  <span className="report-radio-dot" />
                  <span className="report-reason-label">{reason}</span>
                </label>
              );
            })}

            {selectedReason === 'Other' && (
              <input
                type="text"
                className="report-other-input"
                placeholder="Enter your reason"
                value={customReason}
                onChange={(e) => setCustomReason(e.target.value)}
              />
            )}
          </div>

          <div className="report-footer">
            <p className="report-note">Your report will be reviewed by our team.</p>
            <button
              type="button"
              className="btn-report-primary"
              disabled={!canContinue}
              onClick={() => setStep('details')}
            >
              Continue
            </button>
          </div>
        </div>
      ) : (
        <form className="report-body" onSubmit={handleSubmit}>
          <div className="report-intro">
            <h2>Give us more details</h2>
            <p>Tell us what happened, it could aid our review</p>
          </div>

          <div className="report-selected-pill">
            Selected: <strong>{effectiveReason}</strong>
          </div>

          <textarea
            className="report-textarea"
            rows={5}
            placeholder="Describe what happened..."
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />

          <div className="report-footer">
            <p className="report-note">
              Additional information is optional
              <br />
              The profile will be hidden from your matches immediately
            </p>
            <button
              type="submit"
              className="btn-report-primary"
              disabled={step === 'submitting'}
            >
              {step === 'submitting' ? 'Submit' : 'Submit Report'}
            </button>
          </div>

          {step === 'submitting' && (
            <div className="report-loading-overlay">
              <div className="report-spinner" />
              <span>Submitting Report</span>
            </div>
          )}
        </form>
      )}
    </div>
  );
}
