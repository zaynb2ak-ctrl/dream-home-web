import { Link } from "react-router-dom";

import {
  FaBed,
  FaBath,
  FaRulerCombined,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";

const PropertyCard = ({ property }) => {
  return (
    <div className="bg-white rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden w-full max-w-[350px] h-[500px] flex flex-col border border-gray-100">

      {/* Image */}
      <div className="relative w-full h-56 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />

        {/* Arrow Button */}
        <Link to={`/property/${property.id}`}>
          <div className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white shadow-md flex items-center justify-center cursor-pointer hover:bg-[#C9A84C] hover:text-white transition">
            <FaArrowRight />
          </div>
        </Link>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">

        {/* Price */}
        <h2 className="text-[30px] font-bold text-[#C9A84C]">
          PKR {Number(property.price).toLocaleString()}
        </h2>

        {/* Title */}
        <h3 className="text-xl font-semibold text-[#1F2937] mt-2">
          {property.title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-2 mt-3 text-gray-500">
          <FaMapMarkerAlt className="text-[#C9A84C]" />
          <span>{property.location}</span>
        </div>

        {/* Features */}
        <div className="grid grid-cols-3 gap-3 mt-6">

          <div className="bg-gray-100 rounded-xl py-3 flex flex-col items-center">
            <FaBed className="text-[#C9A84C] text-lg" />
            <span className="text-sm mt-1">
              {property.bedrooms}
            </span>
          </div>

          <div className="bg-gray-100 rounded-xl py-3 flex flex-col items-center">
            <FaBath className="text-[#C9A84C] text-lg" />
            <span className="text-sm mt-1">
              {property.bathrooms}
            </span>
          </div>

          <div className="bg-gray-100 rounded-xl py-3 flex flex-col items-center">
            <FaRulerCombined className="text-[#C9A84C] text-lg" />
            <span className="text-sm mt-1">
              {property.area} Sq Ft
            </span>
          </div>

        </div>

        {/* View Details Button */}
        <div className="mt-auto pt-6">
          <Link to={`/property/${property.id}`}>
            <button className="w-full bg-[#C9A84C] hover:bg-[#b69138] text-white py-3 rounded-xl flex justify-center items-center gap-2 font-semibold transition-all duration-300">
              View Details
              <FaArrowRight />
            </button>
          </Link>
        </div>

      </div>

    </div>
  );
};

export default PropertyCard;