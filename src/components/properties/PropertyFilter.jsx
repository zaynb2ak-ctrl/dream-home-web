const PropertyFilter = ({
  category,
  setCategory,
  price,
  setPrice,
  bedrooms,
  setBedrooms,
}) => {
  return (
    <div className="max-w-6xl mx-auto mt-5 bg-white rounded-2xl shadow-md border border-gray-100 p-6">

      <h3 className="text-xl font-semibold text-[#1F2937] mb-6">
        Filter Properties
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-[#F8F8F8] px-4 py-3 outline-none"
          >
            <option>All Categories</option>
            <option>Luxury</option>
            <option>Modern</option>
            <option>Family</option>
            <option>Classic</option>
          </select>
        </div>

        {/* Price */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Price
          </label>

          <select
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-[#F8F8F8] px-4 py-3 outline-none"
          >
            <option>Any Price</option>
            <option>Under 1 Crore</option>
            <option>1 - 3 Crore</option>
            <option>3 - 5 Crore</option>
            <option>Above 5 Crore</option>
          </select>
        </div>

        {/* Bedrooms */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Bedrooms
          </label>

          <select
            value={bedrooms}
            onChange={(e) => setBedrooms(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-[#F8F8F8] px-4 py-3 outline-none"
          >
            <option>Any</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
          </select>
        </div>

      </div>

      <div className="flex justify-end mt-6">
        <button
          className="bg-[#C9A84C] hover:bg-[#B69138] text-white px-8 py-3 rounded-full font-semibold transition"
        >
          Apply Filters
        </button>
      </div>

    </div>
  );
};

export default PropertyFilter;