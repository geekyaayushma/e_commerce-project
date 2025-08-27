import React, { useState } from "react";

const ArtGrid = ({ title, artworks, showViewAll = true }) => {
  const [likedItems, setLikedItems] = useState({});

  const toggleLike = (artworkId) => {
    setLikedItems((prev) => ({
      ...prev,
      [artworkId]: !prev[artworkId],
    }));
  };

  const styles = {
    section: {
      padding: "60px 60px",
      backgroundColor: "#fff",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "40px",
    },
    title: {
      fontSize: "36px",
      fontWeight: "bold",
      color: "#2c3e50",
      margin: 0,
    },
    viewAllLink: {
      color: "#ff2c5f",
      fontSize: "18px",
      fontWeight: "500",
      textDecoration: "none",
      cursor: "pointer",
      transition: "color 0.3s ease",
    },
    artGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
      gap: "30px",
      maxWidth: "1400px",
      margin: "0 auto",
    },
    artCard: {
      backgroundColor: "#fff",
      borderRadius: "12px",
      overflow: "hidden",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      transition: "all 0.3s ease",
      cursor: "pointer",
    },
    artCardHover: {
      transform: "translateY(-5px)",
      boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
    },
    imageContainer: {
      position: "relative",
      width: "100%",
      height: "280px",
      overflow: "hidden",
    },
    artImage: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      transition: "transform 0.3s ease",
    },
    heartButton: {
      position: "absolute",
      top: "15px",
      right: "15px",
      backgroundColor: "rgba(255, 255, 255, 0.9)",
      border: "none",
      borderRadius: "50%",
      width: "40px",
      height: "40px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      fontSize: "18px",
      transition: "all 0.3s ease",
      zIndex: 10,
    },
    heartButtonHover: {
      backgroundColor: "#fff",
      transform: "scale(1.1)",
    },
    artInfo: {
      padding: "20px",
    },
    artistName: {
      fontSize: "18px",
      fontWeight: "bold",
      color: "#2c3e50",
      marginBottom: "5px",
    },
    artTitle: {
      fontSize: "16px",
      color: "#666",
      marginBottom: "5px",
      fontWeight: "normal",
    },
    dimensions: {
      fontSize: "14px",
      color: "#999",
      marginBottom: "15px",
    },
    priceContainer: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    price: {
      fontSize: "20px",
      fontWeight: "bold",
      color: "#2c3e50",
    },
    heartIcon: {
      fontSize: "18px",
      color: "#ddd",
      cursor: "pointer",
      transition: "color 0.3s ease",
    },
    heartIconLiked: {
      color: "#ff2c5f",
    },
  };

  return (
    <section style={styles.section}>
      {/* Header */}
      <div style={styles.header}>
        <h2 style={styles.title}>{title}</h2>
        {showViewAll && (
          <a
            href="#"
            style={styles.viewAllLink}
            onMouseEnter={(e) => (e.target.style.color = "#e01e54")}
            onMouseLeave={(e) => (e.target.style.color = "#ff2c5f")}
          >
            View all
          </a>
        )}
      </div>

      {/* Art Grid */}
      <div style={styles.artGrid}>
        {artworks.map((artwork) => (
          <div
            key={artwork.id}
            style={styles.artCard}
            onMouseEnter={(e) => {
              Object.assign(e.currentTarget.style, styles.artCardHover);
              const img = e.currentTarget.querySelector("img");
              if (img) img.style.transform = "scale(1.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
              const img = e.currentTarget.querySelector("img");
              if (img) img.style.transform = "scale(1)";
            }}
          >
            {/* Image Container */}
            <div style={styles.imageContainer}>
              <img
                src={artwork.image}
                alt={`${artwork.title} by ${artwork.artist}`}
                style={styles.artImage}
              />

              {/* Heart Button */}
            </div>

            {/* Art Information */}
            <div style={styles.artInfo}>
              <h3 style={styles.artistName}>{artwork.artist}</h3>
              <p style={styles.artTitle}>{artwork.title}</p>
              <p style={styles.dimensions}>{artwork.dimensions}</p>

              <div style={styles.priceContainer}>
                <span style={styles.price}>{artwork.price}</span>
                <span
                  style={{
                    ...styles.heartIcon,
                    ...(likedItems[artwork.id] ? styles.heartIconLiked : {}),
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleLike(artwork.id);
                  }}
                >
                  {likedItems[artwork.id] ? "❤️" : "🤍"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ArtGrid;
