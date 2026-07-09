import { useState } from "react";
import property1 from "../../assets/images/properties/property1.png";
import property2 from "../../assets/images/properties/property2.png";
import property3 from "../../assets/images/properties/property3.png";
import property4 from "../../assets/images/properties/property4.png";
import property5 from "../../assets/images/properties/property5.png";

import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

/* ================= PROPERTY CARD ================= */

function PropertyCard({ image, title, price, faded = false }) {
  return (
    <div
      className={`relative w-[220px] h-[290px] rounded-[24px] overflow-hidden flex-shrink-0 ${
        faded ? "opacity-25" : ""
      }`}
    >
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>

      <div className="absolute bottom-5 left-5 text-white">
        <h3 className="text-[22px] font-bold">{title}</h3>

        <p className="text-[14px]">
          Price: Starting from {price}
        </p>
      </div>
    </div>
  );
}

/* ================= DATA ================= */

const properties = [
  {
    image: property1,
    title: "Luxury Villa – 77m²",
    price: "$58,000",
  },
  {
    image: property2,
    title: "Modern Home – 94m²",
    price: "$72,000",
  },
  {
    image: property3,
    title: "Residential House – 65m²",
    price: "$60,000",
  },
  {
    image: property4,
    title: "Smart Home – 60m²",
    price: "$52,000",
  },
];

/* ================= MAIN COMPONENT ================= */

function PropertiesPreview() {
  return (
    <section className="w-full bg-[#FBF0E6] py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-[42px] lg:text-[52px] font-extrabold text-[#241C1A]">
            Catalog of Our Properties for 2027
          </h2>

          <p className="mt-4 text-[16px] text-[#555555] max-w-2xl mx-auto">
            Building premium homes with trusted quality and smart construction.
          </p>
        </div>

        {/* Cards */}
        <div className="relative mt-16">
          {/* Left Arrow */}
          <button className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-[#B47762] flex items-center justify-center text-white">
            <FaChevronLeft />
          </button>

          {/* Right Arrow */}
          <button className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-[#B47762] flex items-center justify-center text-white">
            <FaChevronRight />
          </button>

          <div className="flex justify-center gap-6">
            {/* Left Faded Card */}
            <PropertyCard
              image={property5}
              title="Luxury Villa – 77m²"
              price="$58,000"
              faded
            />

            {/* Main Cards */}
            {properties.map((property) => (
              <PropertyCard
                key={property.title}
                image={property.image}
                title={property.title}
                price={property.price}
              />
            ))}

            {/* Right Faded Card */}
            <PropertyCard
              image={property5}
              title="Luxury Villa – 77m²"
              price="$58,000"
              faded
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default PropertiesPreview;