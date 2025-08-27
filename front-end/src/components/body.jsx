import React, { useState } from "react";
import Hero from "./Hero";
import FeaturedArt from "./featuredart";
import FeaturedArtist from "./featuredartist";
import ArtGalleryPage from "./ArtGalleryPage";

const Body = ({ activeCategory, searchTerm, showGallery }) => {
  console.log("Body rendering with:", {
    activeCategory,
    searchTerm,
    showGallery,
  });

  return (
    <div>
      {showGallery ? (
        // Show the art gallery when a category is selected or search is performed
        <ArtGalleryPage
          activeCategory={activeCategory}
          searchTerm={searchTerm}
        />
      ) : (
        // Show the homepage content
        <>
          <Hero />
          <FeaturedArtist />
          <FeaturedArt />
        </>
      )}
    </div>
  );
};

export default Body;
