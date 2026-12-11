import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";

import SplashScreen from "../pages/splashScreen";
import Onboarding from "../pages/onboarding";
import Choice from "../pages/Choice";
import SignUpSheet from "../components/SignUpSheet";
import SignIn from "../pages/signIn";
import ForgotPassword from "../pages/forgetPassword";
import OTP from "../pages/OTP";
import InterestsPage from "../pages/InterestsPage";
import NotificationsPage from "../pages/NotificationsPage";
import ReportUserFlow from "../components/ReportUserFlow";

function RoutePages() {
  const navigate = useNavigate();

  const handleSocialAuth = (provider) => {
    console.log(`Continuing with ${provider}...`);
    navigate("/choice");
  };

  return (
    <Routes>
      <Route
        path="/"
        element={<SplashScreen onFinish={() => navigate("/onboarding")} />}
      />
      <Route
        path="/onboarding"
        element={
          <Onboarding
            onCreateAccount={() => navigate("/signup")}
            onSignIn={() => navigate("/signin")}
          />
        }
      />
      <Route
        path="/choice"
        element={<Choice onBack={() => navigate("/signup")} />}
      />
      <Route
        path="/signup"
        element={
          <SignUpSheet
            onClose={() => navigate("/onboarding")}
            onSubmit={() => navigate("/otp")}
            onSocialAuth={handleSocialAuth}
            onSwitchToSignIn={() => navigate("/signin")}
          />
        }
      />
      <Route
        path="/otp"
        element={<OTP onBack={() => navigate("/signup")} />}
      />
      <Route
        path="/signin"
        element={
          <SignIn
            onSubmit={() => navigate("/choice")}
            onSocialAuth={handleSocialAuth}
            onSwitchToSignUp={() => navigate("/signup")}
            onForgotPassword={() => navigate("/forgot-password")}
          />
        }
      />
      <Route
        path="/forgot-password"
        element={<ForgotPassword onBack={() => navigate("/signin")} />}
      />
      <Route
        path="/interests"
        element={<InterestsPage onBack={() => navigate(-1)} />}
      />
      <Route
        path="/notifications"
        element={<NotificationsPage onBack={() => navigate(-1)} />}
      />
      <Route
        path="/report-user"
        element={
          <ReportUserFlow
            onBack={() => navigate(-1)}
            onClose={() => navigate(-1)}
          />
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <RoutePages />
    </BrowserRouter>
  );
}

export default AppRoutes;