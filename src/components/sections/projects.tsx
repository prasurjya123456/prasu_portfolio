// src/components/Projects.tsx
import React from "react";
import { RevealOnScroll } from "../revealonscroll";

export const Projects: React.FC = () => {
  const wrapperStyle: React.CSSProperties = {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "80px 20px",
    backgroundColor: "#f0f2f5ff",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const containerStyle: React.CSSProperties = {
    maxWidth: "1100px",
    width: "100%",
    margin: "0 auto",
  };

  const sectionTitleStyle: React.CSSProperties = {
    fontSize: "28px",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: "40px",
    background: "linear-gradient(to right, #3b82f6, #22d3ee)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  };

  const gridStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "24px",
  };

  const cardStyle: React.CSSProperties = {
    padding: "24px",
    borderRadius: "12px",
    backgroundColor: "#ffffff",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    boxShadow: "0 4px 16px rgba(0, 0, 0, 0.05)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  };

  const projectTitleStyle: React.CSSProperties = {
    fontSize: "20px",
    fontWeight: "bold",
    marginBottom: "10px",
  };

  const paragraphStyle: React.CSSProperties = {
    color: "#4b5563",
    fontSize: "15px",
    marginBottom: "16px",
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

  const linkStyle: React.CSSProperties = {
    color: "#3b82f6",
    fontWeight: "500",
    textDecoration: "none",
    fontSize: "14px",
    transition: "color 0.2s ease",
  };

  const projects = [
    {
      title: "Flower/Fruit Detection",
      description:
        "Uses ML (CNN) to classify flowers/fruits from images. Helps in smart agriculture, plant identification, and automation.",
      tech: ["Python", "TensorFlow", "OpenCV","Matplotlib"],
      github: "https://github.com/prasurjya123456/Flower-Classification-using-TensorFlow",
    },
    {
      title:
        "Beneficiary Mgmt System for Grants using Artificial Neural Networks",
      description:
        "ML-powered platform for visual analytics and predictions to optimize grant management.",
      tech: ["Python", "TensorFlow", "Flask"],
      github: "https://github.com/prasurjya123456/Loan-Approval-Prediction-Web-App",
    },
    {
      title: "SVT-text-detection-and-recognition",
      description:
        "SVT is a dataset for detecting and recognizing text in real-world street images. It features challenging, low-resolution, and variably oriented text.",
      tech: ["Deep Learning (CNN)", "Tesseract", "Image Processing", "Pytorch"],
      github: "https://github.com/prasurjya123456/SVT-text-detection-and-recognition-IITG-internship-assignment-02",
    },
    {
      title: "Handwritten Digit Recognition with MNIST and Custom Image Upload",
      description:
        "This project demonstrates how to train a Convolutional Neural Network (CNN) using the MNIST dataset and then use it to recognize handwritten numbers from uploaded images. It includes digit segmentation, prediction, number-to-words conversion, and an interactive image upload interface in Google Colab.",
      tech: ["Python 3","TensorFlow / Keras","NumPy","Matplotlib","OpenCV (cv2)","num2words","IPython","ipywidgets"],
      github: "https://github.com/prasurjya123456/Handwritten-Digit-Recognition-with-MNIST-and-Custom-Image-Upload",
    },
    {
      title: "Gender-Detection-using-Logistic-Regression",
      description:
        "This project implements a Logistic Regression model to classify gender based on features provided in a dataset (gender_detection.csv). It demonstrates a full machine learning pipeline including data preprocessing, model training, and evaluation.",
      tech: ["Python3", "Scikit-learn", "Pandas","NumPy","Matplotlib","Jupyter Notebook"],
      github: "https://github.com/prasurjya123456/Gender-Detection-using-Logistic-Regression",
    },
    {
      title: "Qr code generator",
      description:
        "This project demonstrates how to train a Convolutional Neural Network (CNN) using the MNIST dataset and then use it to recognize handwritten numbers from uploaded images. It includes digit segmentation, prediction, number-to-words conversion, and an interactive image upload interface in Google Colab.",
      tech: ["Express", "React", "Redis"],
      github: "https://github.com/prasurjya123456/Handwritten-Digit-Recognition-with-MNIST-and-Custom-Image-Upload",
    },
  ];

  return (
    <section id="projects" style={wrapperStyle}>
      <RevealOnScroll>
        <div style={containerStyle}>
          <h2 style={sectionTitleStyle}>Featured Projects</h2>
          <div style={gridStyle}>
            {projects.map((proj, index) => (
              <div key={index} style={cardStyle}>
                <h3 style={projectTitleStyle}>{proj.title}</h3>
                <p style={paragraphStyle}>{proj.description}</p>
                <div style={{ marginBottom: "16px" }}>
                  {proj.tech.map((tech, i) => (
                    <span key={i} style={pillStyle}>
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={proj.github}
                  style={linkStyle}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Project →
                </a>
              </div>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
