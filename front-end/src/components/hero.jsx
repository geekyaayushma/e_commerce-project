import React, { useState, useEffect } from "react";
import mainlandscape from "../assets/mainlandscape.jpg";
import mainlandscape2 from "../assets/mainlandscape2.jpg";
import mainlandscape3 from "../assets/mainlandscape3.jpg";

const Hero = () => {
  const images = [mainlandscape, mainlandscape2, mainlandscape3];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [images.length]);

  const styles = {
    section: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "40px 60px",
      backgroundColor: "#8ecae6",
      marginTop: "0px",
      minHeight: "600px",
    },
    left: {
      flex: 1,
      color: "#000",
      paddingRight: "60px",
    },
    title: {
      fontSize: "40px",
      fontWeight: "bold",
      marginBottom: "20px",
      lineHeight: "1.2",
    },
    text: {
      fontSize: "18px",
      marginBottom: "30px",
      lineHeight: "1.6",
      color: "#333",
    },
    buttonContainer: {
      display: "flex",
      gap: "15px",
      alignItems: "center",
    },
    button: {
      backgroundColor: "#ff2c5f",
      color: "#fff",
      border: "none",
      padding: "12px 24px",
      fontSize: "16px",
      fontWeight: "bold",
      borderRadius: "8px",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
    right: {
      flex: 1.2,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      position: "relative",
    },
    imageContainer: {
      position: "relative",
      width: "100%",
      maxWidth: "650px",
      height: "450px",
      overflow: "hidden",
      borderRadius: "15px",
      boxShadow: "0px 8px 30px rgba(0,0,0,0.2)",
    },
    image: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      transition: "all 0.8s ease-in-out",
      borderRadius: "15px",
    },
  };

  return (
    <section style={styles.section}>
      {/* Left Side */}
      <div style={styles.left}>
        <h1 style={styles.title}>Find art you'll love</h1>
        <p style={styles.text}>
          As a certified B Corp, we're supporting artists to build a career
          doing what they love. By shopping original art on Artfinder, you're
          helping us to achieve our mission.
        </p>
        <div style={styles.buttonContainer}>
          <button
            style={styles.button}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#e01e54")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#ff2c5f")}
          >
            Shop now
          </button>
        </div>
      </div>

      {/* Right Side */}
      <div style={styles.right}>
        <div style={styles.imageContainer}>
          <img
            src={images[current]}
            alt={`Beautiful art piece ${current + 1}`}
            style={styles.image}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
