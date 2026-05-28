import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Header from "./components/Header";
import AboutUs from "./components/AboutUs";
import CatchKitchen from "./components/CatchKitchen";
import FeaturesSection from "./components/FeaturesSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import ProductShowcase from "./components/ProductShowcase";
import YouTubePlayer from "./components/YouTubePlayer";
import ContactPage from "./components/ContactPage";
import SingleSpices from "./components/SingleSpices";
import MixedSpices from "./components/MixedSpices";
import CookingPaste from "./components/CookingPaste";
import Gravies from "./components/Gavies";
import Hing from "./components/Hing";
import WholeSpices from "./components/WholeSpices";
import Recipies from "./components/recipies/Recipies";

function App() {
  const location = useLocation(); // Get current location

  // Check if the current path includes '/catch-recipe'
  const isCatchRecipePage = location.pathname.includes("/catch-recipe");

  return (
    <>
      {/* Conditionally render Header */}
      {!isCatchRecipePage && <Header />}
      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <FeaturesSection />
              <ProductShowcase />
              <YouTubePlayer />
              <CatchKitchen />
            </>
          }
        />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/singlespices" element={<SingleSpices />} />
        <Route path="/wholespices" element={<WholeSpices />} />
        <Route path="/mixedspices" element={<MixedSpices />} />
        <Route path="/cookingpaste" element={<CookingPaste />} />
        <Route path="/gravies" element={<Gravies />} />
        <Route path="/hing" element={<Hing />} />
        <Route path="/catch-recipe" element={<Recipies />} />
      </Routes>
      {/* Conditionally render Footer */}
      {!isCatchRecipePage && <Footer />}
    </>
  );
}

export default function RootApp() {
  return (
    <Router>
      <App />
    </Router>
  );
}
