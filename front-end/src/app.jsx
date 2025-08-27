import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Body from "./components/Body";
import Footer from "./components/Footer";

function App() {
  const [activeCategory, setActiveCategory] = useState("All art");
  const [searchTerm, setSearchTerm] = useState("");
  const [showGallery, setShowGallery] = useState(false);

  const handleCategoryChange = (category) => {
    console.log(`App: Category changed to ${category}`);
    setActiveCategory(category);
    setSearchTerm("");

    if (category === "All art" && !showGallery) {
      setShowGallery(true);
    } else if (category === "All art" && showGallery) {
      setShowGallery(false);
    } else {
      setShowGallery(true);
    }
  };

  const handleSearch = (term) => {
    console.log(`App: Search term: ${term}`);
    if (term && term.trim() !== "") {
      setSearchTerm(term.trim());
      setActiveCategory("All art");
      setShowGallery(true);
    }
  };

  // Handle logo click to go back to homepage
  const handleLogoClick = () => {
    setShowGallery(false);
    setActiveCategory("All art");
    setSearchTerm("");
  };

  console.log("App state:", { activeCategory, searchTerm, showGallery });

  return (
    <div className="App">
      <Header
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        onSearch={handleSearch}
      />
      <Body
        activeCategory={activeCategory}
        searchTerm={searchTerm}
        showGallery={showGallery}
      />
      <Footer />
    </div>
  );
}

export default App;
