import React from "react";
import Hero from "./HeroSection";
import Categories from "./Categories";
import CuisineGrid from "./CuisineGrid";
import PopularRecipes from "./RecipeCard";
import QuickAndEasy from "./QuickAndEasy";
import VideoGallery from "./VideoGallery";
import Footer from "./Footer";
import RecipieHeader from "./RecipieHeader";

const Recipies = () => {
  return (
    <>
      <RecipieHeader />
      <Hero />
      <Categories />
      <CuisineGrid />
      <PopularRecipes />
      <QuickAndEasy />
      <VideoGallery />
      <Footer />
    </>
  );
};

export default Recipies;
