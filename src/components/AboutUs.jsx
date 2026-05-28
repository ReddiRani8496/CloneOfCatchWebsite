import React from "react";
import award1 from "../assets/award1.jpg";
import award2 from "../assets/award2.jpg";
import topImage from "../assets/aboutus.webp";

function AboutUs() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <img src={topImage} />
      <header className="py-4 ">
        <div className="container mx-auto">
          <h1 className="text-center text-4xl font-bold text-red-500">
            About Us
          </h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            DS Group
          </h2>
          <p className="text-gray-600 leading-relaxed">
            "The Dharampal Satyapal (DS) Group is a multi-business corporation
            with a strong Indian and international presence. Founded in the year
            1929, it is an inspiring and successful business story that blends a
            remarkable history and legacy with visionary growth and innovation.
            The Group has always remained committed to creating premium quality
            products and continues to build successful brands across many other
            categories. The product range from the Group has evolved
            magnificently over the years and its undeterred pursuit of ‘Quality
            & Innovation’ has given impetus to consumer loyalty and
            satisfaction.
          </p>
          <p className="text-gray-600 leading-relaxed mt-4">
            The product portfolio of DS Group has evolved magnificently over the
            years and today, it has a strong presence in high-growth sectors
            such as F&B which includes Spices and Beverages, Confectionary,
            Dairy, Mouth Fresheners, Hospitality, Tobacco, Packaging, and
            Agroforestry.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            DS Spiceco
          </h2>
          <p className="text-gray-600 leading-relaxed">
            DS Spiceco is a part of the Multi-Business Corporation DS Group,
            which houses the popular brands Catch, Kewal, and Not Just Nuts. The
            Catch brand (Catch Salt & Spices) from DS Spiceco offers an enviable
            range of whole, pure, and blended spice sprinklers and pastes;
            across eight categories with more than 131 variants and 263 SKUs.
          </p>
          <p className="text-gray-600 leading-relaxed mt-4">
            Kewal spices is a part of DS Spiceco that promises purity and
            traditional taste with quality ingredients and caters to a growing
            popular segment of consumers. The current portfolio of Kewal spices
            consists of pure cooking spices and a range of popular blends.
          </p>
          <p className="text-gray-600 leading-relaxed mt-4">
            Not Just Nuts is a range of healthy snacks that include salted
            Peanuts, Roasted Cashews, and Roasted Almonds with masala variants
            in Peanuts and Cashews. The salted variants come with the goodness
            of rock salt and the masala variants have the special taste of Dilli
            6, making them flavorsome and delicious.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Catch Foods
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Catch Salts & Spices has been at the vanguard of the Indian spice
            market, adapting tradition and bringing innovation at every step.
            Launched with revolutionary tabletop salt and pepper sprinklers in
            1987, the brand enjoys a pivotal place in Indian kitchens.
          </p>
          <p className="text-gray-600 leading-relaxed mt-4">
            With a presence of nearly three decades in India, Catch Spices is
            today a household name synonymous with quality innovation. From pure
            spices to whole ones, sprinklers to blended spices, Catch covers the
            entire spectrum of home and professional cooking in India.
          </p>
        </section>
        <section className="flex flex-row">
          <img src={award1} height={150} width={150} />
          <img src={award2} height={150} width={150} />
        </section>
      </main>
    </div>
  );
}

export default AboutUs;
