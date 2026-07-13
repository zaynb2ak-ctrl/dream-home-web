const PropertySort = ({ sortBy, setSortBy, totalProperties }) => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex flex-col md:flex-row items-center justify-between">

        {/* Left */}
        <div>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1F2937]">
            Featured Properties
          </h2>

          <p className="text-gray-500 mt-2 text-lg">
            Showing
            <span className="text-[#C9A84C] font-semibold">
              {" "}
              {totalProperties}{" "}
            </span>
            Properties
          </p>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4 mt-6 md:mt-0">

          <span className="text-gray-600 font-medium">
            Sort By
          </span>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-52 bg-white border border-gray-200 rounded-full px-5 py-3 shadow-md outline-none hover:shadow-lg transition duration-300 cursor-pointer"
          >
            <option value="newest">Newest</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="bedrooms">Bedrooms</option>
          </select>

        </div>

      </div>
    </section>
  );
};

export default PropertySort;