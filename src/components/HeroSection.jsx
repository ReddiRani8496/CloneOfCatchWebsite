import React, { useState, useEffect } from "react";
import { useMediaQuery } from "react-responsive";
import image1 from "../assets/Mobile/mobile1.jpg";
import image2 from "../assets/Mobile/mobile2.jpg";
import image3 from "../assets/Mobile/mobile3.jpg";
import image4 from "../assets/Mobile/mobile4.png";
import image5 from "../assets/Mobile/mobile5.jpg";
import image6 from "../assets/Mobile/mobile6.jpg";
import bannerImage from "../assets/Catch-foods-home-banner.png";
import completeRangeImage from "../assets/complete-range.png";
import kitchenRangeImage from "../assets/Catch-KitchenRange.jpg";
import catchKitchenImage from "../assets/CatchKitchen.jpg";
import nutsRangeImage from "../assets/Catch-Not-Just-Nuts-Range.webp";

const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const desktopSlides = [
    {
      src: bannerImage,
      alt: "Black Pepper Sprinkler",
    },
    { src: completeRangeImage, alt: "Black Pepper Sprinkler" },
    { src: kitchenRangeImage, alt: "Table Salt Sprinkler" },
    { src: catchKitchenImage, alt: "Chat Masala Sprinkler" },
    {
      src: nutsRangeImage,
      alt: "Black Pepper Grinder",
    },
  ];

  const mobileSlides = [
    { src: image1, alt: "Black Pepper Sprinkler" },
    { src: image2, alt: "Black Pepper Sprinkler" },
    { src: image3, alt: "Table Salt Sprinkler" },
    { src: image4, alt: "Black Pepper Grinder" },
    { src: image5, alt: "Black Pepper Sprinkler" },
    { src: image6, alt: "Table Salt Sprinkler" },
  ];

  const isMobile = useMediaQuery({ maxWidth: 768 });

  const slides = isMobile ? mobileSlides : desktopSlides;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="relative w-full h-[500px] overflow-hidden">
      <div
        className="flex transition-transform duration-700"
        style={{
          transform: `translateX(-${currentSlide * 100}vw)`,
          width: `${slides.length * 100}vw`,
        }}
      >
        {slides.map((slide, index) => (
          <img
            key={index}
            src={slide.src}
            alt={slide.alt}
            className="w-full h-[500px] object-cover"
          />
        ))}
      </div>

      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full ${
              currentSlide === index ? "bg-red-600" : "border border-red-600"
            }`}
          ></button>
        ))}
      </div>

      <button
        className="absolute top-1/2 left-4 transform -translate-y-1/2 text-white bg-black bg-opacity-50 p-2 rounded-full"
        onClick={() =>
          setCurrentSlide(
            currentSlide === 0 ? slides.length - 1 : currentSlide - 1,
          )
        }
      >
        &#8249;
      </button>

      <button
        className="absolute top-1/2 right-4 transform -translate-y-1/2 text-white bg-black bg-opacity-50 p-2 rounded-full"
        onClick={() => setCurrentSlide((currentSlide + 1) % slides.length)}
      >
        &#8250;
      </button>
    </div>
  );
};

export default Carousel;
