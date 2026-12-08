import React, { useEffect } from "react";
import logo from "../assets/flatmate-logo.png";

function SplashScreen({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="splash-screen">
      <img
        src={logo}
        alt="FlatMateNG Logo"
        className="splash-logo"
      />
      <div className="loading-spinner" />
    </div>
  );
}

export default SplashScreen;