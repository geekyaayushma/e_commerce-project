import React from "react";
import ArtistGrid from "./artistgrid"; // Note: Capital A for consistency

// Import images with error handling
import potrait1 from "../assets/potrait1.jpg";
import krishna_god from "../assets/krishna_god.jpg";
import krishna_god2 from "../assets/krishna_god2.jpg";
import potrait2 from "../assets/potrait2.jpg";

// Fallback image in case imports fail
const fallbackImage =
  "https://via.placeholder.com/120x120/cccccc/666666?text=No+Image";

const artists = [
  {
    id: 1,
    name: "Teis Albers",
    bio: "Mixed-media artist blending nature and urban life.",
    image: potrait1 || fallbackImage,
    works: 12,
  },
  {
    id: 2,
    name: "Cheba",
    bio: "Acrylic painter known for cosmic-inspired art.",
    image: potrait2 || fallbackImage,
    works: 8,
  },
  {
    id: 3,
    name: "Lana Frey",
    bio: "Oil painter focusing on modern realism.",
    image: krishna_god || fallbackImage,
    works: 15,
  },
  {
    id: 4,
    name: "Rebecca Denton",
    bio: "Etching & engraving specialist.",
    image: krishna_god2 || fallbackImage,
    works: 5,
  },
];

const FeaturedArtist = () => {
  // Add console log for debugging
  console.log("FeaturedArtist component rendering");
  console.log("Artists data:", artists);

  return (
    <div>
      {/* Add a fallback in case ArtistGrid doesn't render */}
      <ArtistGrid title="Featured Artists" artists={artists} />
    </div>
  );
};

export default FeaturedArtist;
