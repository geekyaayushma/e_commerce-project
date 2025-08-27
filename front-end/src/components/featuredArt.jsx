import React from "react";
import ArtGrid from "./ArtGrid";
import potrait1 from "../assets/potrait1.jpg";
import krishna_god from "../assets/krishna_god.jpg";
import krishna_god2 from "../assets/krishna_god2.jpg";
import potrait2 from "../assets/potrait2.jpg";

const artworks = [
  {
    id: 1,
    artist: "Teis Albers",
    title: "Mixed-media painting",
    dimensions: "80 x 120cm",
    price: "£1858",
    image: potrait1,
  },
  {
    id: 2,
    artist: "Cheba",
    title: "Acrylic painting",
    dimensions: "70 x 70cm",
    price: "£850",
    image: krishna_god,
  },
  {
    id: 3,
    artist: "Lana Frey",
    title: "Oil painting",
    dimensions: "50 x 70cm",
    price: "£1469",
    image: krishna_god2,
  },
  {
    id: 4,
    artist: "Rebecca Denton",
    title: "Etchings & engravings",
    dimensions: "20 x 20cm",
    price: "£85",
    image: potrait2,
  },
];

const HomePage = () => {
  return (
    <>
      <ArtGrid title="Featured art" artworks={artworks} />
    </>
  );
};

export default HomePage;
