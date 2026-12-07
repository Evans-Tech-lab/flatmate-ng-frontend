import { useState } from "react";
import SignUpSheet from "./components/SignUpSheet";

function App() {
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);

  function handleSignUp(formData) {
    console.log("Sign Up submitted:", formData);
    setIsSignUpOpen(false);
  }

  return (
    <div>
      <button type="button" onClick={() => setIsSignUpOpen(true)}>
        Sign Up
      </button>

      <SignUpSheet
        isOpen={isSignUpOpen}
        onClose={() => setIsSignUpOpen(false)}
        onSubmit={handleSignUp}
        onSocialAuth={(provider) => console.log("Social auth:", provider)}
        onSwitchToSignIn={() => setIsSignUpOpen(false)}
      />
    </div>
  );
}

export default App;