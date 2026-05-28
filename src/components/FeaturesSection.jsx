import React from "react";
import { useMediaQuery } from "react-responsive";
import farmImage from "../assets/farm2.png";
import convenientImage from "../assets/convenient3.png";
import ltgImage from "../assets/ltg.png";
import turmericImage from "../assets/turmeric.jpg";
import chiliImage from "../assets/chilli.png";

const FeaturesSection = () => {
  const features = [
    {
      icon: farmImage,
      title: "Sourced From Best Farms",
      description:
        "Catch Spices are sourced from the prime spice growing locations to ensure the highest quality.",
    },
    {
      icon: convenientImage,
      title: "Packed Hygienically",
      description:
        "Catch spices are packed using state-of-the-art equipment ensuring minimal human contact.",
    },
    {
      icon: ltgImage,
      title: "LTG",
      description:
        "Low Temperature Grinding ensures better retention of natural oils & flavours in the spice.",
    },
  ];

  const isMobile = useMediaQuery({ maxWidth: 768 });

  return (
    <section className="py-16 bg-white relative">
      {!isMobile && (
        <>
          <img
            src={turmericImage}
            alt="Turmeric"
            className="absolute left-0 top-[350px] transform -translate-y-1/2 w-40 h-72"
          />

          <img
            src={chiliImage}
            alt="Chili"
            className="absolute right-0 top-[300px] transform -translate-y-1/2 w-40 h-auto"
          />
        </>
      )}

      <div className="container mx-auto text-center px-4">
        <h2
          className="text-[#ec1c23] text-4xl md:mb-32 mb-20"
          style={{ fontFamily: "'Raleway', sans-serif" }}
        >
          Discover the world of Exotic and Authentic Spices from Catch - Kyunki
          Khana Sirf Khana Nahi Hota
        </h2>

        <div className="flex flex-wrap justify-center items-start space-x-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="max-w-xs text-center flex flex-col items-center md:mb-0 mb-8"
            >
              <img
                src={feature.icon}
                alt={feature.title}
                className="mb-4 w-16 h-16"
              />
              <h3 className="text-lg text-black font-normal">
                {feature.title}
              </h3>
              <p className="text-gray-600 mt-2">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
