import { useParams } from "react-router-dom";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import PropertyDetails from "../components/properties/PropertyDetails";

import property1 from "../assets/images/properties/property1.png";
import property2 from "../assets/images/properties/property2.png";
import property3 from "../assets/images/properties/property3.png";
import property4 from "../assets/images/properties/property4.png";
import property5 from "../assets/images/properties/property5.png";

const properties = [
  {
    id: 1,
    title: "Modern Luxury Villa",
    price: 25000000,
    location: "DHA Lahore",
    bedrooms: 4,
    bathrooms: 3,
    area: 3200,
    image: property1,
    description:
      "Luxury villa with spacious rooms, beautiful garden and premium finishing.",
  },

  {
    id: 2,
    title: "Elegant Family House",
    price: 18500000,
    location: "Bahria Town Lahore",
    bedrooms: 5,
    bathrooms: 4,
    area: 3600,
    image: property2,
    description:
      "Perfect family home with modern architecture and peaceful surroundings.",
  },

  {
    id: 3,
    title: "Smart City Apartment",
    price: 9800000,
    location: "Islamabad",
    bedrooms: 3,
    bathrooms: 2,
    area: 1800,
    image: property3,
    description:
      "Modern apartment with smart home features and secure environment.",
  },

  {
    id: 4,
    title: "Premium Luxury Home",
    price: 32000000,
    location: "Gulberg Lahore",
    bedrooms: 6,
    bathrooms: 5,
    area: 4500,
    image: property4,
    description:
      "Premium luxury home with elegant interior and spacious living areas.",
  },

  {
    id: 5,
    title: "Classic Dream Villa",
    price: 27000000,
    location: "DHA Phase 6",
    bedrooms: 5,
    bathrooms: 4,
    area: 3900,
    image: property5,
    description:
      "Beautiful villa offering comfort, luxury and modern lifestyle.",
  },
];

const PropertyDetailPage = () => {
  const { id } = useParams();

  const property = properties.find(
    (item) => item.id === Number(id)
  );

  return (
    <>
      <Navbar />

      <PropertyDetails property={property} />

      <Footer />
    </>
  );
};

export default PropertyDetailPage;