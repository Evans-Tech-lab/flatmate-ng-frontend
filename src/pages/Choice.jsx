import React, { useState } from "react";
import choiceImage from "../assets/choice.png";

function Choice({ onBack, onNext }) {
  const [selectedOption, setSelectedOption] = useState("");

  const handleNext = () => {
    if (!selectedOption) return;

    console.log("Selected option:", selectedOption);

    if (onNext) {
      onNext(selectedOption);
    }
  };

  return (
    <div className="choice-container">

      <div className="choice-header">
        <button
          className="back-button"
          onClick={onBack}
        >
          &#8249;
        </button>

        <h3>I am looking for?</h3>
      </div>

      <div className="choice-illustration">
        <img
          src={choiceImage}
          alt="Boy thinking"
        />
      </div>

      <div className="choice-intro">
        <h2>
          Are you a seeker or you have a flat?
        </h2>

        <p>
          Don't worry, you can always change
          <br />
          this in settings
        </p>
      </div>

      <div className="choice-options">

        <div
          className={`choice-option ${
            selectedOption === "Seeker" ? "selected" : ""
          }`}
          onClick={() => setSelectedOption("Seeker")}
        >
          <span className="choice-icon">
            <i className="fa-solid fa-users"></i>
          </span>

          <div className="choice-text">
            <h4>Seeker</h4>

            <p>
              I'm looking for the perfect flat mate
              <br />
              to rent a place with.
            </p>
          </div>

          <input
            type="radio"
            name="choice"
            checked={selectedOption === "Seeker"}
            onChange={() => setSelectedOption("Seeker")}
          />
        </div>

        <div
          className={`choice-option ${
            selectedOption === "Haver" ? "selected" : ""
          }`}
          onClick={() => setSelectedOption("Haver")}
        >
          <span className="choice-icon">
            <i className="fa-solid fa-house"></i>
          </span>

          <div className="choice-text">
            <h4>Haver</h4>

            <p>
              I have a flat and I am looking for the
              <br />
              perfect flat mate to share it with.
            </p>
          </div>

          <input
            type="radio"
            name="choice"
            checked={selectedOption === "Haver"}
            onChange={() => setSelectedOption("Haver")}
          />
        </div>

      </div>

      <p className="choice-hint">
        {selectedOption
          ? `${selectedOption} selected`
          : "Please select an option"}
      </p>


      <button
        className="choice-next"
        disabled={!selectedOption}
        onClick={handleNext}
      >
        Next
      </button>

    </div>
  );
}

export default Choice;