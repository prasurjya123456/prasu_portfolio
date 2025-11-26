// src/components/LoadingScreen.tsx
import React, { useEffect, useState } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [text, setText] = useState("");
  const fullText = "<hello world>";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.substring(0, index));
      index++;

      if (index > fullText.length) {
        clearInterval(interval);
        setTimeout(() => onComplete(), 1000);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  // Inline styles
  const screenStyle: React.CSSProperties = {
    position: "fixed",
    inset: 0,
    zIndex: 50,
    backgroundColor: "#000000",
    color: "#f3f4f6",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  };

  const textStyle: React.CSSProperties = {
    fontSize: "32px",
    fontFamily: "'Courier New', Courier, monospace",
    fontWeight: "bold",
    marginBottom: "20px",
    display: "flex",
    alignItems: "center",
  };

  const barWrapperStyle: React.CSSProperties = {
    width: "200px",
    height: "2px",
    backgroundColor: "#1f2937", // gray-800
    borderRadius: "4px",
    overflow: "hidden",
    position: "relative",
  };

  const loadingBarStyle: React.CSSProperties = {
    width: "40%",
    height: "100%",
    backgroundColor: "#3b82f6",
    boxShadow: "0 0 15px #3b82f6",
    animation: "loading 1.5s infinite linear",
  };

  const cursorStyle: React.CSSProperties = {
    animation: "blink 1s steps(2, start) infinite",
    marginLeft: "4px",
  };

  return (
    <div style={screenStyle}>
      <div style={textStyle}>
        {text}
        <span style={cursorStyle}>|</span>
      </div>

      <div style={barWrapperStyle}>
        <div style={loadingBarStyle}></div>
      </div>

      {/* Keyframes */}
      <style>
        {`
          @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(250%); }
          }

          @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
          }
        `}
      </style>
    </div>
  );
};
