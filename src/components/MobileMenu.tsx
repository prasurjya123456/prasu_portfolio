// src/components/MobileMenu.tsx
import React from "react";

interface MobileMenuProps {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ menuOpen, setMenuOpen }) => {
  const containerStyle: React.CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: menuOpen ? "100vh" : "0",
    backgroundColor: "rgba(10, 10, 10, 0.8)",
    zIndex: 40,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    transition: "all 0.3s ease-in-out",
    opacity: menuOpen ? 1 : 0,
    pointerEvents: menuOpen ? "auto" : "none",
  };

  const closeButtonStyle: React.CSSProperties = {
    position: "absolute",
    top: "24px",
    right: "24px",
    fontSize: "32px",
    color: "#ffffff",
    background: "none",
    border: "none",
    cursor: "pointer",
  };

  const linkStyleBase: React.CSSProperties = {
    fontSize: "24px",
    fontWeight: 600,
    color: "#ffffff",
    margin: "16px 0",
    transform: menuOpen ? "translateY(0)" : "translateY(20px)",
    opacity: menuOpen ? 1 : 0,
    transition: "all 0.3s ease",
    textDecoration: "none",
  };

  return (
    <div style={containerStyle}>
      <button
        onClick={() => setMenuOpen(false)}
        style={closeButtonStyle}
        aria-label="Close Menu"
      >
        &times;
      </button>

      {["home", "about", "projects", "contact"].map((section) => (
        <a
          key={section}
          href={`#${section}`}
          onClick={() => setMenuOpen(false)}
          style={linkStyleBase}
        >
          {section.charAt(0).toUpperCase() + section.slice(1)}
        </a>
      ))}
    </div>
  );
};
