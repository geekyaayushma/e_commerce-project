import React from "react";
import { FaUser, FaShoppingCart, FaSearch } from "react-icons/fa";

const Header = ({ activeCategory, onCategoryChange, onSearch }) => {
  const categories = [
    "All art",
    "Painting",
    "Prints",
    "Photography",
    "Sculpture",
    "Drawing",
    "Collage",
    "Inspiration",
  ];

  const styles = {
    header: {
      fontFamily: "Arial, sans-serif",
      backgroundColor: "#fff8f5",
      borderBottom: "1px solid #e0e0e0",
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
    },
    headerTop: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "10px 20px",
    },
    logo: {
      fontSize: "24px",
      fontWeight: "bold",
      color: "#ff2c5f",
      cursor: "pointer",
    },
    searchBar: {
      display: "flex",
      alignItems: "center",
      flex: 1,
      margin: "0 20px",
      maxWidth: "500px",
    },
    input: {
      flex: 1,
      padding: "8px 12px",
      border: "1px solid #ccc",
      borderRadius: "20px 0 0 20px",
      outline: "none",
      fontSize: "14px",
    },
    button: {
      padding: "8px 12px",
      border: "1px solid #ccc",
      borderLeft: "none",
      backgroundColor: "#ff2c5f",
      color: "white",
      borderRadius: "0 20px 20px 0",
      cursor: "pointer",
      transition: "background-color 0.3s ease",
    },
    icons: {
      fontSize: "20px",
      marginLeft: "15px",
      cursor: "pointer",
      color: "#333",
      transition: "color 0.3s ease",
    },
    navLinks: {
      display: "flex",
      justifyContent: "center",
      padding: "10px 0",
      backgroundColor: "#f8f8f8",
      flexWrap: "wrap",
      gap: "10px",
    },
    link: {
      margin: "0 10px",
      textDecoration: "none",
      color: "#000",
      fontWeight: "bold",
      fontSize: "14px",
      padding: "8px 16px",
      borderRadius: "20px",
      transition: "all 0.3s ease",
      cursor: "pointer",
      whiteSpace: "nowrap",
    },
    activeLink: {
      backgroundColor: "#ff2c5f",
      color: "white",
    },
    spacer: {
      height: "110px",
    },
  };

  const handleCategoryClick = (category) => {
    console.log(`Category clicked: ${category}`);
    onCategoryChange(category);
  };

  const handleSearch = (e) => {
    if (e.key === "Enter" || e.type === "click") {
      const searchTerm =
        e.type === "click"
          ? e.target.previousElementSibling.value
          : e.target.value;

      if (onSearch) {
        onSearch(searchTerm);
      }
      console.log(`Searching for: ${searchTerm}`);
    }
  };

  const handleLogoClick = () => {
    onCategoryChange("All art");
  };

  const handleButtonHover = (e) => {
    e.target.style.backgroundColor = "#e01e54";
  };

  const handleButtonLeave = (e) => {
    e.target.style.backgroundColor = "#ff2c5f";
  };

  const handleIconHover = (e) => {
    e.target.style.color = "#ff2c5f";
  };

  const handleIconLeave = (e) => {
    e.target.style.color = "#333";
  };

  const handleLinkHover = (e, category) => {
    if (activeCategory !== category) {
      e.target.style.backgroundColor = "#ff2c5f";
      e.target.style.color = "white";
    }
  };

  const handleLinkLeave = (e, category) => {
    if (activeCategory !== category) {
      e.target.style.backgroundColor = "transparent";
      e.target.style.color = "#000";
    }
  };

  return (
    <>
      <header style={styles.header}>
        <div style={styles.headerTop}>
          <div style={styles.logo} onClick={handleLogoClick}>
            Artfinder
          </div>

          <div style={styles.searchBar}>
            <input
              type="text"
              placeholder="Search artworks, artists..."
              style={styles.input}
              onKeyPress={handleSearch}
            />
            <button
              style={styles.button}
              onClick={handleSearch}
              onMouseEnter={handleButtonHover}
              onMouseLeave={handleButtonLeave}
            >
              <FaSearch />
            </button>
          </div>

          <div>
            <FaUser
              style={styles.icons}
              onMouseEnter={handleIconHover}
              onMouseLeave={handleIconLeave}
            />
            <FaShoppingCart
              style={styles.icons}
              onMouseEnter={handleIconHover}
              onMouseLeave={handleIconLeave}
            />
          </div>
        </div>

        <nav style={styles.navLinks}>
          {categories.map((category, index) => (
            <span
              key={index}
              style={{
                ...styles.link,
                ...(activeCategory === category ? styles.activeLink : {}),
              }}
              onClick={() => handleCategoryClick(category)}
              onMouseEnter={(e) => handleLinkHover(e, category)}
              onMouseLeave={(e) => handleLinkLeave(e, category)}
            >
              {category}
            </span>
          ))}
        </nav>
      </header>

      <div style={styles.spacer}></div>
    </>
  );
};

export default Header;
