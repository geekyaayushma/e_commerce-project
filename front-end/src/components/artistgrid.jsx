import React from "react";

const ArtistGrid = ({ title, artists, showViewAll = true }) => {
  console.log("ArtistGrid rendering with:", { title, artists, showViewAll });

  // Handle case where artists array is empty or undefined
  if (!artists || artists.length === 0) {
    return (
      <section style={{ padding: "60px", textAlign: "center" }}>
        <h2>No artists available</h2>
      </section>
    );
  }

  const styles = {
    section: {
      padding: "60px 20px",
      backgroundColor: "#fff",
      minHeight: "400px", // Ensure section is visible
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "40px",
      maxWidth: "1200px",
      margin: "0 auto 40px auto",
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
    artistGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
      gap: "30px",
      maxWidth: "1200px",
      margin: "0 auto",
    },
    artistCard: {
      backgroundColor: "#fff",
      borderRadius: "12px",
      overflow: "hidden",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      transition: "all 0.3s ease",
      textAlign: "center",
      padding: "20px",
      cursor: "pointer",
      border: "1px solid #f0f0f0",
    },
    artistImage: {
      width: "120px",
      height: "120px",
      borderRadius: "50%",
      objectFit: "cover",
      marginBottom: "15px",
      border: "3px solid #f8f8f8",
    },
    artistName: {
      fontSize: "20px",
      fontWeight: "bold",
      color: "#2c3e50",
      marginBottom: "8px",
      margin: "0 0 8px 0",
    },
    artistBio: {
      fontSize: "14px",
      color: "#666",
      marginBottom: "10px",
      lineHeight: "1.4",
      margin: "0 0 10px 0",
    },
    worksCount: {
      fontSize: "14px",
      color: "#999",
      margin: 0,
    },
  };

  const handleImageError = (e) => {
    e.target.src =
      "https://via.placeholder.com/120x120/cccccc/666666?text=No+Image";
  };

  const handleCardHover = (e) => {
    e.currentTarget.style.transform = "translateY(-5px)";
    e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
  };

  const handleCardLeave = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
  };

  return (
    <section style={styles.section}>
      {/* Header */}
      <div style={styles.header}>
        <h2 style={styles.title}>{title || "Featured Artists"}</h2>
        {showViewAll && (
          <a
            href="#"
            style={styles.viewAllLink}
            onMouseEnter={(e) => (e.target.style.color = "#e01e54")}
            onMouseLeave={(e) => (e.target.style.color = "#ff2c5f")}
            onClick={(e) => {
              e.preventDefault();
              console.log("View all artists clicked");
            }}
          >
            View all
          </a>
        )}
      </div>

      {/* Artist Grid */}
      <div style={styles.artistGrid}>
        {artists.map((artist) => (
          <div
            key={artist.id}
            style={styles.artistCard}
            onMouseEnter={handleCardHover}
            onMouseLeave={handleCardLeave}
            onClick={() => console.log(`Artist ${artist.name} clicked`)}
          >
            <img
              src={artist.image}
              alt={artist.name}
              style={styles.artistImage}
              onError={handleImageError}
              loading="lazy"
            />
            <h3 style={styles.artistName}>{artist.name}</h3>
            <p style={styles.artistBio}>{artist.bio}</p>
            <p style={styles.worksCount}>
              {artist.works} work{artist.works !== 1 ? "s" : ""} available
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ArtistGrid;
