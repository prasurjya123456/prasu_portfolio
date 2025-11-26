// src/components/Home.tsx (Revised)
import React from "react";
// Assuming RevealOnScroll handles the animation wrapper
import { RevealOnScroll } from "../revealonscroll"; 

export const Home: React.FC = () => {
    // --- Styles Adjusted for Screenshot Appearance ---

    const wrapperStyle: React.CSSProperties = {
        minHeight: "100vh", // Use minHeight for full viewport, but allow expansion
        width: "100%",
        display: "flex",
        flexDirection: "column", // Use column to place header/content sequentially
        justifyContent: "flex-start", // Start content from the top
        alignItems: "center",
        padding: "50px 20px 0", // Added top padding for spacing from the top edge
        boxSizing: "border-box",
        fontFamily: "inherit", // Use a standard system font or explicitly define
        overflowX: "hidden",
        backgroundColor: "#ffffff", // Ensure white background
    };

    const contentStyle: React.CSSProperties = {
        textAlign: "center",
        zIndex: 10,
        maxWidth: "650px", // Slightly less width for better focus
        margin: "80px auto 0", // Add top margin to center the hero content lower
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
    };

    // New Styles for Profile Image/Avatar
    const profileContainerStyle: React.CSSProperties = {
        borderRadius: "50%",
        marginBottom: "30px",
        // The soft blue halo effect
        boxShadow: "0 0 0 15px rgba(0, 123, 255, 0.15), 0 0 0 30px rgba(0, 123, 255, 0.08)",
    };

    const profileImageStyle: React.CSSProperties = {
        width: "180px",
        height: "180px",
        borderRadius: "50%",
        objectFit: "cover",
        display: "block",
    };
    
    // Adjusted H1 style to match the black/blue coloring
    const greetingStyle: React.CSSProperties = {
        fontSize: "3.2em", // Larger font size
        fontWeight: "800", // Extra bold
        marginBottom: "5px",
        lineHeight: 1.2,
        color: "#1f2937", // Dark gray/black for "Hi, I'm"
    };

    const nameHighlightStyle: React.CSSProperties = {
        color: "#007bff", // Bright blue for the name
    };
    
    // New Style for the Tagline (A web developer and machine learning enthusiast)
    const taglineStyle: React.CSSProperties = {
        color: "#4b5563",
        fontSize: "1.25em",
        fontWeight: 400,
        marginBottom: "10px",
    };
    
    // Adjusted Paragraph Style for the main description
    const descriptionStyle: React.CSSProperties = {
        color: "#4b5563",
        fontSize: "1em",
        marginBottom: "40px",
        maxWidth: "500px", // Constrain the descriptive text width
    };

    // Button styles from your original code are good, using the new blue:
    const buttonContainerStyle: React.CSSProperties = {
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        flexWrap: "wrap",
    };

    const primaryButtonStyle: React.CSSProperties = {
        backgroundColor: "#007bff", // Bright Blue
        color: "#ffffff",
        padding: "12px 25px",
        borderRadius: "5px",
        fontWeight: 500,
        fontSize: "16px",
        border: "none",
        cursor: "pointer",
        transition: "all 0.3s ease",
        textDecoration: "none",
    };

    const secondaryButtonStyle: React.CSSProperties = {
        backgroundColor: "transparent",
        color: "#333", // Dark color for secondary text
        border: "1px solid #ccc", // Light gray border
        padding: "12px 25px",
        borderRadius: "5px",
        fontWeight: 500,
        fontSize: "16px",
        cursor: "pointer",
        transition: "all 0.3s ease",
        textDecoration: "none",
    };

    return (
        <section id="home" style={wrapperStyle}>
            {/* You'll need a proper header component for "PG" and the "☰" icon here */}
            
            <RevealOnScroll>
                <div style={contentStyle}>
                    {/* 1. Profile Image with Halo */}
                    <div style={profileContainerStyle}>
                        <img 
                           src="https://i.ibb.co/DH9Nn4mj/pasport.jpg" // <-- Replace this with your image URL/path
        alt="Prasurjya Goswami"
        style={profileImageStyle}
                        />
                        
                    </div>

                    {/* 2. Heading/Greeting */}
                    <h1 style={greetingStyle}>
                        Hi, I'm <span style={nameHighlightStyle}>Prasurjya Goswami</span> 
                    </h1>

                    {/* 3. Tagline */}
                    <p style={taglineStyle}>
                        A web developer and machine learning enthusiast
                    </p>

                    {/* 4. Description (Concise) */}
                    <p style={descriptionStyle}>
                        7th semester B.Tech CSE student at GIMT Ghy, passionate about creating innovative solutions through code.
                    </p>

                    {/* 5. Action Buttons */}
                    <div style={buttonContainerStyle}>
                        <a href="#projects" style={primaryButtonStyle}>
                            View My Work
                        </a>
                        <a href="#contact" style={secondaryButtonStyle}>
                            Get In Touch
                        </a>
                    </div>
                    
                    {/* Scroll Down Arrow Placeholder */}
                    <div style={{ marginTop: '50px', fontSize: '2em', color: '#ccc' }}>
                        ↓
                    </div>
                </div>
            </RevealOnScroll>
        </section>
    );
};