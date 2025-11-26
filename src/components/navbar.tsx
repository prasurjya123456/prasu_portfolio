import React, { useEffect } from "react";

interface NavbarProps {
  menuOpen: boolean;
  setMenuOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ menuOpen, setMenuOpen }) => {
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  const navStyle: React.CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    zIndex: 1000,
    backgroundColor: "rgba(0, 0, 0, 0.85)",
    backdropFilter: "blur(10px)",
    borderBottom: "1px solid rgba(255,255,255,0.1)",
    boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
  };

  const containerStyle: React.CSSProperties = {
    maxWidth: "1280px",
    margin: "0 auto",
    padding: "0 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    height: "64px",
  };

  const logoStyle: React.CSSProperties = {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: "20px",
    fontWeight: 700,
    color: "#ffffff",
    textDecoration: "none",
  };

  const logoAccentStyle: React.CSSProperties = {
    color: "#3b82f6",
  };

  const burgerStyle: React.CSSProperties = {
    fontSize: "28px",
    color: "#ffffff",
    cursor: "pointer",
    display: "block",
  };

  const navLinksContainerStyle: React.CSSProperties = {
    display: "none",
  };

  const linkStyle: React.CSSProperties = {
    color: "#d1d5db",
    fontSize: "16px",
    fontWeight: 500,
    textDecoration: "none",
    marginLeft: "24px",
    transition: "color 0.3s",
  };

  const mediaQuery = `
    @media(min-width: 768px) {
      .nav-links {
        display: flex !important;
      }
      .burger {
        display: none !important;
      }
    }
  `;

  return (
    <>
      <nav style={navStyle}>
        <div style={containerStyle}>
          <a href="#home" style={logoStyle}>
            prasu<span style={logoAccentStyle}>.portfolio</span>
          </a>

          <div
            className="burger"
            style={burgerStyle}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            &#9776;
          </div>



          <div className="nav-links" style={navLinksContainerStyle}>
            {["home", "about", "projects", "contact"].map((section) => (
              <a key={section} href={`#${section}`} style={linkStyle}>
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <style>{mediaQuery}</style>
    </>
  );
};
