import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import PropertyGrid from "../components/properties/PropertyGrid";
import PropertySearch from "../components/properties/PropertySearch";
import PropertyFilter from "../components/properties/PropertyFilter";
import PropertySort from "../components/properties/PropertySort";

import property1 from "../assets/images/properties/property1.png";
import property2 from "../assets/images/properties/property2.png";
import property3 from "../assets/images/properties/property3.png";
import property4 from "../assets/images/properties/property4.png";
import property5 from "../assets/images/properties/property5.png";

const properties = [
  {
    id: 1,
    image: property1,
    title: "Luxury Villa",
    type: "Villa",
    price: "3 Crore",
    location: "Lahore",
    bedrooms: 4,
    bathrooms: 3,
    area: 2400,
  },
  {
    id: 2,
    image: property2,
    title: "Modern House",
    type: "House",
    price: "2.5 Crore",
    location: "Islamabad",
    bedrooms: 3,
    bathrooms: 2,
    area: 2000,
  },
  {
    id: 3,
    image: property3,
    title: "Family Home",
    type: "House",
    price: "4 Crore",
    location: "Karachi",
    bedrooms: 5,
    bathrooms: 4,
    area: 3000,
  },
  {
    id: 4,
    image: property4,
    title: "Luxury Apartment",
    type: "Apartment",
    price: "1.8 Crore",
    location: "Lahore",
    bedrooms: 2,
    bathrooms: 2,
    area: 1600,
  },
  {
    id: 5,
    image: property5,
    title: "Classic House",
    type: "House",
    price: "2.2 Crore",
    location: "Multan",
    bedrooms: 3,
    bathrooms: 2,
    area: 1800,
  },
];

const PropertiesPage = () => {
  const [searchParams] = useSearchParams();

  const city = searchParams.get("city") || "";
  const type = searchParams.get("type") || "";
  const homeBedroom = searchParams.get("bedroom") || "";

  const [showFilter, setShowFilter] = useState(false);

  const [category, setCategory] = useState("All Categories");
  const [price, setPrice] = useState("Any Price");
  const [bedrooms, setBedrooms] = useState("Any");
  const [sortBy, setSortBy] = useState("newest");

  const toggleFilter = () => {
    setShowFilter(!showFilter);
  };

  const filteredProperties = properties.filter((property) => {
  // Hero Section Search
  const cityMatch =
    city === "" || property.location === city;

  const typeMatch =
    type === "" || property.type === type;

  const homeBedroomMatch =
    homeBedroom === "" ||
    property.bedrooms >= Number(homeBedroom);

  // Properties Page Filters
  const categoryMatch =
    category === "All Categories" ||
    property.title.toLowerCase().includes(category.toLowerCase()) ||
    property.type.toLowerCase().includes(category.toLowerCase());

  const bedroomMatch =
    bedrooms === "Any" ||
    property.bedrooms >= Number(bedrooms);

  const propertyPrice = parseFloat(property.price);

  let priceMatch = true;

  switch (price) {
    case "Under 1 Crore":
      priceMatch = propertyPrice < 1;
      break;

    case "1 - 3 Crore":
      priceMatch = propertyPrice >= 1 && propertyPrice <= 3;
      break;

    case "3 - 5 Crore":
      priceMatch = propertyPrice > 3 && propertyPrice <= 5;
      break;

    case "Above 5 Crore":
      priceMatch = propertyPrice > 5;
      break;

    default:
      priceMatch = true;
  }

  return (
    cityMatch &&
    typeMatch &&
    homeBedroomMatch &&
    categoryMatch &&
    bedroomMatch &&
    priceMatch
  );
});
const sortedProperties = [...filteredProperties];

switch (sortBy) {
  case "low":
    sortedProperties.sort(
      (a, b) => parseFloat(a.price) - parseFloat(b.price)
    );
    break;

  case "high":
    sortedProperties.sort(
      (a, b) => parseFloat(b.price) - parseFloat(a.price)
    );
    break;

  case "bedrooms":
    sortedProperties.sort(
      (a, b) => b.bedrooms - a.bedrooms
    );
    break;

  default:
    break;
}

return (
  <>
    <Navbar />

    <main className="bg-[#FBF5EF] min-h-screen pt-28">
      <PropertySearch toggleFilter={toggleFilter} />

      {showFilter && (
        <PropertyFilter
          category={category}
          setCategory={setCategory}
          price={price}
          setPrice={setPrice}
          bedrooms={bedrooms}
          setBedrooms={setBedrooms}
        />
      )}

    <PropertySort
  sortBy={sortBy}
  setSortBy={setSortBy}
  totalProperties={sortedProperties.length}
/>

     <PropertyGrid
  properties={sortedProperties}
/>
    </main>

    <Footer />
  </>
);
};

export default PropertiesPage;