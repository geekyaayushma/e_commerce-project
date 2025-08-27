import React from "react";

const Footer = () => {
  const styles = {
    footer: {
      backgroundColor: "#2c3e50",
      color: "#fff",
      padding: "60px 20px 20px 20px",
      marginTop: "80px",
    },
    container: {
      maxWidth: "1200px",
      margin: "0 auto",
    },
    footerContent: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "40px",
      marginBottom: "40px",
    },
    section: {
      display: "flex",
      flexDirection: "column",
    },
    sectionTitle: {
      fontSize: "18px",
      fontWeight: "bold",
      marginBottom: "20px",
      color: "#fff",
    },
    linkList: {
      listStyle: "none",
      padding: 0,
      margin: 0,
    },
    linkItem: {
      marginBottom: "10px",
    },
    link: {
      color: "#bdc3c7",
      textDecoration: "none",
      fontSize: "14px",
      transition: "color 0.3s ease",
      cursor: "pointer",
    },
    socialLinks: {
      display: "flex",
      gap: "15px",
      marginTop: "10px",
    },
    socialIcon: {
      width: "40px",
      height: "40px",
      backgroundColor: "#34495e",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#fff",
      textDecoration: "none",
      fontSize: "18px",
      transition: "all 0.3s ease",
      cursor: "pointer",
    },
    newsletter: {
      marginTop: "20px",
    },
    newsletterInput: {
      display: "flex",
      gap: "10px",
      marginTop: "15px",
    },
    emailInput: {
      flex: 1,
      padding: "12px 15px",
      border: "1px solid #34495e",
      borderRadius: "5px",
      backgroundColor: "#34495e",
      color: "#fff",
      fontSize: "14px",
    },
    subscribeBtn: {
      padding: "12px 20px",
      backgroundColor: "#ff2c5f",
      color: "#fff",
      border: "none",
      borderRadius: "5px",
      fontSize: "14px",
      fontWeight: "500",
      cursor: "pointer",
      transition: "background-color 0.3s ease",
    },
    divider: {
      height: "1px",
      backgroundColor: "#34495e",
      margin: "40px 0 20px 0",
    },
    bottomSection: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "20px",
    },
    copyright: {
      fontSize: "14px",
      color: "#bdc3c7",
    },
    bottomLinks: {
      display: "flex",
      gap: "30px",
      flexWrap: "wrap",
    },
    logo: {
      fontSize: "24px",
      fontWeight: "bold",
      color: "#fff",
      marginBottom: "15px",
    },
    description: {
      color: "#bdc3c7",
      fontSize: "14px",
      lineHeight: "1.6",
      marginBottom: "20px",
    },
  };

  const handleLinkHover = (e) => {
    e.target.style.color = "#ff2c5f";
  };

  const handleLinkLeave = (e) => {
    e.target.style.color = "#bdc3c7";
  };

  const handleSocialHover = (e) => {
    e.target.style.backgroundColor = "#ff2c5f";
    e.target.style.transform = "translateY(-2px)";
  };

  const handleSocialLeave = (e) => {
    e.target.style.backgroundColor = "#34495e";
    e.target.style.transform = "translateY(0)";
  };

  const handleSubscribeHover = (e) => {
    e.target.style.backgroundColor = "#e01e54";
  };

  const handleSubscribeLeave = (e) => {
    e.target.style.backgroundColor = "#ff2c5f";
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    const email = e.target.previousElementSibling.value;
    if (email) {
      alert(`Thank you for subscribing with ${email}!`);
      e.target.previousElementSibling.value = "";
    }
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.footerContent}>
          {/* Company Info */}
          <div style={styles.section}>
            <div style={styles.logo}>ArtGallery</div>
            <p style={styles.description}>
              Discover extraordinary art from talented artists around the world.
              We connect art lovers with unique pieces that inspire and
              captivate.
            </p>
            <div style={styles.socialLinks}>
              <a
                href="#"
                style={styles.socialIcon}
                onMouseEnter={handleSocialHover}
                onMouseLeave={handleSocialLeave}
                onClick={(e) => e.preventDefault()}
              >
                📘
              </a>
              <a
                href="#"
                style={styles.socialIcon}
                onMouseEnter={handleSocialHover}
                onMouseLeave={handleSocialLeave}
                onClick={(e) => e.preventDefault()}
              >
                📷
              </a>
              <a
                href="#"
                style={styles.socialIcon}
                onMouseEnter={handleSocialHover}
                onMouseLeave={handleSocialLeave}
                onClick={(e) => e.preventDefault()}
              >
                🐦
              </a>
              <a
                href="#"
                style={styles.socialIcon}
                onMouseEnter={handleSocialHover}
                onMouseLeave={handleSocialLeave}
                onClick={(e) => e.preventDefault()}
              >
                💼
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div style={styles.section}>
            <h4 style={styles.sectionTitle}>Quick Links</h4>
            <ul style={styles.linkList}>
              <li style={styles.linkItem}>
                <a
                  href="#"
                  style={styles.link}
                  onMouseEnter={handleLinkHover}
                  onMouseLeave={handleLinkLeave}
                  onClick={(e) => e.preventDefault()}
                >
                  Browse Art
                </a>
              </li>
              <li style={styles.linkItem}>
                <a
                  href="#"
                  style={styles.link}
                  onMouseEnter={handleLinkHover}
                  onMouseLeave={handleLinkLeave}
                  onClick={(e) => e.preventDefault()}
                >
                  Featured Artists
                </a>
              </li>
              <li style={styles.linkItem}>
                <a
                  href="#"
                  style={styles.link}
                  onMouseEnter={handleLinkHover}
                  onMouseLeave={handleLinkLeave}
                  onClick={(e) => e.preventDefault()}
                >
                  Collections
                </a>
              </li>
              <li style={styles.linkItem}>
                <a
                  href="#"
                  style={styles.link}
                  onMouseEnter={handleLinkHover}
                  onMouseLeave={handleLinkLeave}
                  onClick={(e) => e.preventDefault()}
                >
                  New Arrivals
                </a>
              </li>
              <li style={styles.linkItem}>
                <a
                  href="#"
                  style={styles.link}
                  onMouseEnter={handleLinkHover}
                  onMouseLeave={handleLinkLeave}
                  onClick={(e) => e.preventDefault()}
                >
                  Sale Items
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div style={styles.section}>
            <h4 style={styles.sectionTitle}>Categories</h4>
            <ul style={styles.linkList}>
              <li style={styles.linkItem}>
                <a
                  href="#"
                  style={styles.link}
                  onMouseEnter={handleLinkHover}
                  onMouseLeave={handleLinkLeave}
                  onClick={(e) => e.preventDefault()}
                >
                  Paintings
                </a>
              </li>
              <li style={styles.linkItem}>
                <a
                  href="#"
                  style={styles.link}
                  onMouseEnter={handleLinkHover}
                  onMouseLeave={handleLinkLeave}
                  onClick={(e) => e.preventDefault()}
                >
                  Photography
                </a>
              </li>
              <li style={styles.linkItem}>
                <a
                  href="#"
                  style={styles.link}
                  onMouseEnter={handleLinkHover}
                  onMouseLeave={handleLinkLeave}
                  onClick={(e) => e.preventDefault()}
                >
                  Sculptures
                </a>
              </li>
              <li style={styles.linkItem}>
                <a
                  href="#"
                  style={styles.link}
                  onMouseEnter={handleLinkHover}
                  onMouseLeave={handleLinkLeave}
                  onClick={(e) => e.preventDefault()}
                >
                  Digital Art
                </a>
              </li>
              <li style={styles.linkItem}>
                <a
                  href="#"
                  style={styles.link}
                  onMouseEnter={handleLinkHover}
                  onMouseLeave={handleLinkLeave}
                  onClick={(e) => e.preventDefault()}
                >
                  Mixed Media
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div style={styles.section}>
            <h4 style={styles.sectionTitle}>Stay Updated</h4>
            <p style={styles.description}>
              Subscribe to our newsletter for the latest art updates and
              exclusive offers.
            </p>
            <div style={styles.newsletter}>
              <div style={styles.newsletterInput}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  style={styles.emailInput}
                />
                <button
                  style={styles.subscribeBtn}
                  onMouseEnter={handleSubscribeHover}
                  onMouseLeave={handleSubscribeLeave}
                  onClick={handleSubscribe}
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={styles.divider}></div>

        {/* Bottom Section */}
        <div style={styles.bottomSection}>
          <div style={styles.copyright}>
            © 2024 ArtGallery. All rights reserved.
          </div>
          <div style={styles.bottomLinks}>
            <a
              href="#"
              style={styles.link}
              onMouseEnter={handleLinkHover}
              onMouseLeave={handleLinkLeave}
              onClick={(e) => e.preventDefault()}
            >
              Privacy Policy
            </a>
            <a
              href="#"
              style={styles.link}
              onMouseEnter={handleLinkHover}
              onMouseLeave={handleLinkLeave}
              onClick={(e) => e.preventDefault()}
            >
              Terms of Service
            </a>
            <a
              href="#"
              style={styles.link}
              onMouseEnter={handleLinkHover}
              onMouseLeave={handleLinkLeave}
              onClick={(e) => e.preventDefault()}
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
