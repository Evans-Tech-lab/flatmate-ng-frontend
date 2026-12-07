import SignUpSheet from "./components/SignUpSheet";

function App() {
  function handleSignUp(formData) {
    console.log("Sign Up submitted:", formData);
  }

  function handleSocialAuth(provider) {
    console.log("Social auth clicked:", provider);
  }

  function handleSwitchToSignIn() {
    console.log("Navigate to Sign In");
  }

  return (
    <SignUpSheet
      onSubmit={handleSignUp}
      onSocialAuth={handleSocialAuth}
      onSwitchToSignIn={handleSwitchToSignIn}
    />
  );
}

export default App;
