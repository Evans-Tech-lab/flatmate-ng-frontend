import React, { useState } from "react";
import onboarding1 from "../assets/onboarding1.png";
import onboarding2 from "../assets/onboarding2.png";
import onboarding3 from "../assets/onboarding3.png";

const onboardingData = [
  {
    image: onboarding1,
    title: "Discover a Better Way to Rent",
    description: "Connect with people looking to share accommodation and split rental costs. Make finding a suitable co-tenant easier, more affordable and less stressful."
  },
  {
    image: onboarding2,
    title: "Compatibility Matters",
    description: "Find people who align with your budget, location, daily habits and lifestyle. Because a good flat mate should be more than someone who can pay the rent."
  },
  {
    image: onboarding3,
    title: "Trust Before You Share",
    description: "Explore detailed profile, discover compatibility insights and connect through mutual interest. Make more detailed decisions before sharing your space."
  }
];

function Onboarding({ onCreateAccount, onSignIn }) {
  const [currentPage, setCurrentPage] = useState(0);

  const nextPage = () => {
    if (currentPage < 2) {
      setCurrentPage(currentPage + 1);
    }
  };

  const previousPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const skip = () => {
    setCurrentPage(2);
  };

  const current = onboardingData[currentPage];

  return (
    <div className="onboarding-wrapper">
      <div className="onboarding-card">

        <div className="onboarding-top">
          {currentPage === 2 ? (
            <button
              className="text-button back-top"
              onClick={previousPage}
            >
              Back
            </button>
          ) : (
            <button
              className="text-button skip-button"
              onClick={skip}
            >
              Skip
            </button>
          )}
        </div>

        <div className="onboarding-main">

          <img
            src={current.image}
            alt={current.title}
            className="onboarding-image"
          />

          <h2>{current.title}</h2>

          <p>{current.description}</p>

        </div>

        <div className="page-indicators">
          {onboardingData.map((_, index) => (
            <span
              key={index}
              className={
                currentPage === index ? "active-dot" : ""
              }
            />
          ))}
        </div>

        <div className="onboarding-actions">

          {currentPage === 0 && (
            <button className="primary-button" onClick={nextPage}>
              Next
            </button>
          )}

          {currentPage === 1 && (
            <div className="button-row">
              <button
                className="secondary-button"
                onClick={previousPage}
              >
                ‹ Back
              </button>

              <button className="primary-button" onClick={nextPage}>
                Next
              </button>
            </div>
          )}

          {currentPage === 2 && (
            <div className="final-buttons">
              <button
                className="primary-button"
                onClick={onCreateAccount}
              >
                Create Account
              </button>

              <button
                className="secondary-button"
                onClick={onSignIn}
              >
                Sign In
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default Onboarding;






// function Onboarding() {
//   const [currentPage, setCurrentPage] = useState(0);

//   const nextPage = () => {
//     if (currentPage < onboardingData.length - 1) {
//       setCurrentPage(currentPage + 1);
//     } else {
//       alert("Welcome to FlatMateNG!");
//     }
//   };

//   const previousPage = () => {
//     if (currentPage > 0) {
//       setCurrentPage(currentPage - 1);
//     }
//   };

//   const current = onboardingData[currentPage];

//   return (
//     <div className="onboarding-screen">

//       <button onClick={() => alert("Skip onboarding")}>
//         Skip
//       </button>

//       <div className="onboarding-content">
//         <h1>{current.title}</h1>
//         <p>{current.description}</p>
//       </div>

//       <div className="onboarding-indicators">
//         {onboardingData.map((_, index) => (
//           <span
//             key={index}
//             className={
//               currentPage === index ? "active" : ""
//             }
//           />
//         ))}
//       </div>

//       <div className="onboarding-buttons">
//         <button
//           onClick={previousPage}
//           disabled={currentPage === 0}
//         >
//           Back
//         </button>

//         <button onClick={nextPage}>
//           {currentPage === 2 ? "Get Started" : "Next"}
//         </button>
//       </div>

//     </div>
//   );
// }

// export default Onboarding;


