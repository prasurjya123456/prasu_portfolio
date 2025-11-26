// src/components/ContactForm.tsx
import React from "react";
import { useForm } from "react-hook-form";
import { Github, Linkedin } from "lucide-react";
import { contactSubmit } from "../api"; // Mock or implement your own API logic

type FormData = {
  name: string;
  email: string;
  message: string;
};

const ContactForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    console.log("Form Submitted:", data);
    try {
      const response = await contactSubmit(data);
      console.log("API Response:", response);
      reset();
    } catch (error) {
      console.error("Submission Error:", error);
      alert("Something went wrong. Please try again later.");
    }
  };

  const wrapperStyle: React.CSSProperties = {
    display: "flex",
    justifyContent: "center",
    padding: "80px 20px 30px 20px",
    backgroundColor: "#f9fafc98",
  };

  const containerStyle: React.CSSProperties = {
    width: "100%",
    maxWidth: "1100px",
    padding: "40px 50px",
    borderRadius: "16px",
    backgroundColor: "#ffffff9f",
    boxShadow: "0 10px 35px rgba(0, 0, 0, 0.1)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };

  const labelStyle: React.CSSProperties = {
    fontWeight: 600,
    marginBottom: "8px",
    display: "block",
    fontSize: "16px",
    alignSelf: "flex-start",
  };

  const fieldStyle: React.CSSProperties = {
    display: "block",
    width: "100%",
    padding: "14px",
    marginBottom: "40px",
    borderRadius: "8px",
    border: "1px solid #b8babda9",
    fontSize: "15px",
    transition: "all 0.3s ease",
  };

  const errorStyle: React.CSSProperties = {
    color: "#e53935",
    fontSize: "14px",
    marginBottom: "12px",
    alignSelf: "flex-start",
  };

  const buttonStyle: React.CSSProperties = {
    backgroundColor: "#1d4ed8",
    color: "#fff",
    padding: "14px",
    border: "none",
    borderRadius: "8px",
    fontSize: "17px",
    fontWeight: "bold",
    cursor: "pointer",
    width: "100%",
    transition: "background-color 0.3s ease",
  };

  const footerStyle: React.CSSProperties = {
    marginTop: "70px",
    fontSize: "14px",
    color: "#99a0adff",
    textAlign: "center",
  };

  const iconContainerStyle: React.CSSProperties = {
    display: "flex",
    gap: "16px",
    marginTop: "20px",
  };

  const iconStyle: React.CSSProperties = {
    color: "#374151",
    cursor: "pointer",
    transition: "color 0.3s ease",
  };

  return (
    <div style={wrapperStyle}>
      <form style={containerStyle} onSubmit={handleSubmit(onSubmit)}>
        <h2
          style={{
            textAlign: "center",
            marginBottom: "35px",
            fontSize: "28px",
            color: "#111827",
          }}
        >
          Contact Me
        </h2>

        <label style={labelStyle}>Name</label>
        <input
          style={fieldStyle}
          {...register("name", { required: "Name is required" })}
          placeholder="Enter your name"
        />
        {errors.name && <p style={errorStyle}>{errors.name.message}</p>}

        <label style={labelStyle}>Email</label>
        <input
          style={fieldStyle}
          type="email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Invalid email format",
            },
          })}
          placeholder="Enter your email"
        />
        {errors.email && <p style={errorStyle}>{errors.email.message}</p>}

        <label style={labelStyle}>Message</label>
        <textarea
          style={{ ...fieldStyle, height: "150px", resize: "vertical" }}
          {...register("message", { required: "Message is required" })}
          placeholder="Write your message"
        />
        {errors.message && <p style={errorStyle}>{errors.message.message}</p>}

        <button type="submit" style={buttonStyle} disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>

        <div style={iconContainerStyle}>
          <a
            href="https://github.com/prasurjya123456"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={28} style={iconStyle} />
          </a>

          <a
            href="https://www.linkedin.com/in/prasurjya-goswami-405b2424b/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin size={28} style={iconStyle} />
          </a>
        </div>

        <div style={footerStyle}>
          &copy; 2025 Prasurjya Goswami. All rights reserved.
        </div>
      </form>
    </div>
  );
};

export default ContactForm;