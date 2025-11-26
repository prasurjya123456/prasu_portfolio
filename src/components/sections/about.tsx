// src/components/About.tsx
import React from "react";
import { RevealOnScroll } from "../revealonscroll";

export const About: React.FC = () => {
  const frontendSkills = ["HTML", "CSS", "TailwindCSS", "Python", "Java"];
  const backendSkills = ["Node.js", "React.js", "Python", "AWS", "MongoDB"];

  const wrapperStyle: React.CSSProperties = {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "60px 20px",
    backgroundColor: "#f0f2f5",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const containerStyle: React.CSSProperties = {
    width: "100%",
    maxWidth: "1000px",
  };

  const cardStyle: React.CSSProperties = {
    padding: "30px",
    borderRadius: "12px",
    backgroundColor: "#ffffff",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
    marginBottom: "30px",
    transition: "transform 0.3s",
  };

  const sectionTitleStyle: React.CSSProperties = {
    textAlign: "center",
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "30px",
    background: "linear-gradient(to right, #3b82f6, #22d3ee)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  };

  const headingStyle: React.CSSProperties = {
    fontSize: "20px",
    fontWeight: "bold",
    marginBottom: "15px",
  };

  const paragraphStyle: React.CSSProperties = {
    color: "#4b5563",
    marginBottom: "20px",
    lineHeight: "1.6",
  };

  const pillStyle: React.CSSProperties = {
    backgroundColor: "#e0f2fe",
    color: "#3b82f6",
    padding: "6px 14px",
    borderRadius: "9999px",
    fontSize: "13px",
    fontWeight: "500",
    display: "inline-block",
    margin: "4px",
    transition: "all 0.3s",
  };

  const twoColumnGrid: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
  };

  const listStyle: React.CSSProperties = {
    paddingLeft: "20px",
    color: "#4b5563",
    lineHeight: "1.6",
  };

  return (
    <section id="about" style={wrapperStyle}>
      <RevealOnScroll>
        <div style={containerStyle}>
          <h2 style={sectionTitleStyle}>About Me</h2>

          <div style={cardStyle}>
            <p style={paragraphStyle}>
              Passionate developer with expertise in building scalable web
              applications and creating innovative solutions.
            </p>

            <div style={twoColumnGrid}>
              <div>
                <h3 style={headingStyle}>Frontend</h3>
                <div>
                  {frontendSkills.map((tech, index) => (
                    <span key={index} style={pillStyle}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 style={headingStyle}>Backend</h3>
                <div>
                  {backendSkills.map((tech, index) => (
                    <span key={index} style={pillStyle}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div style={twoColumnGrid}>
            <div style={cardStyle}>
              <h3 style={headingStyle}>🏫 Education</h3>
              <ul style={listStyle}>
                <li>
                  <strong>B.Tech in Computer Science</strong> - GIMT, Guwahati
                  (2022–2026)
                </li>
                <li>
                  Relevant Coursework: Data Structures, Web Development, Cloud
                  Computing...
                </li>
              </ul>
            </div>

            <div style={cardStyle}>
              <h3 style={headingStyle}>💼 Work Experience</h3>
              <div style={{ color: "#4b5563", lineHeight: "1.6" }}>
                <div style={{ marginBottom: "10px" }}>
                  <strong>
                    Web Developer intern at InternPe (2023) 
                  </strong>
                  <div>
                  <strong>
                     Machine Learning Intern at NIELIT Guwahati (2024) 
                  </strong>
                  </div>
                </div>
                <div>
                  <strong>Web Development Intern at ARODOS Guwahati (2025)</strong>
                  
                </div>
                <div>
                  <strong>Deep Learning Intern at IIT Guwahati (2025)</strong>
                  <p></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
