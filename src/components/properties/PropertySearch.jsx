import {
  FaSearch,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { FaSlidersH } from "react-icons/fa";

const PropertySearch = ({ toggleFilter }) => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-8">

      {/* Heading */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-[#1F2937]">
          Find Your Dream Property
        </h2>

        <p className="text-gray-500 mt-2 text-lg">
          Explore the best properties in your city
        </p>
      </div>

      {/* Search + Filter */}
      <div className="flex items-center gap-4">

        {/* Search Box */}
        <div className="flex-1 bg-white rounded-full shadow-lg border border-gray-100 p-2">

          <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_auto] gap-2">

            {/* Search */}
            <div className="flex items-center gap-3 px-5 py-3 bg-[#F8F8F8] rounded-full">
              <FaSearch className="text-[#C9A84C]" />

              <input
                type="text"
                placeholder="Search Property..."
                className="w-full bg-transparent outline-none text-gray-700 placeholder:text-gray-400"
              />
            </div>

            {/* Location */}
            <div className="flex items-center gap-3 px-5 py-3 bg-[#F8F8F8] rounded-full">
              <FaMapMarkerAlt className="text-[#C9A84C]" />

              <input
                type="text"
                placeholder="Location"
                className="w-full bg-transparent outline-none text-gray-700 placeholder:text-gray-400"
              />
            </div>

            {/* Search Button */}
            <button className="px-8 py-3 rounded-full bg-[#C9A84C] text-white font-semibold hover:bg-[#B69138] transition-all duration-300">
              Search
            </button>

          </div>

        </div>

        {/* Filter Button */}
        <button
          onClick={toggleFilter}
          className="h-[60px] px-8 bg-white border border-gray-200 rounded-full shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-3"
        >
          <FaSlidersH className="text-[#1F2937]" />
          <span className="font-medium text-[#1F2937]">
            Filters
          </span>
        </button>

      </div>

    </section>
  );
};

export default PropertySearch;