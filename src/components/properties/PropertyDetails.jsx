import {
  FaBed,
  FaBath,
  FaRulerCombined,
  FaMapMarkerAlt,
} from "react-icons/fa";

const PropertyDetails = ({ property }) => {
  if (!property) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-gray-700">
          Property Not Found
        </h2>
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="bg-white rounded-[30px] shadow-xl p-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          
          {/* Left */}
          <div>
            <img
              src={property.image}
              alt={property.title}
              className="w-full rounded-[30px] object-cover"
            />
          </div>

          {/* Right */}
          <div>
            <span className="inline-block bg-[#C9A84C] text-white px-4 py-2 rounded-full text-sm">
              Featured Property
            </span>

            <h1 className="text-5xl font-bold text-[#1F2937] mt-5">
              {property.title}
            </h1>

            <h2 className="text-3xl font-bold text-[#C9A84C] mt-3">
              PKR {Number(property.price).toLocaleString()}
            </h2>

            <div className="flex items-center gap-2 mt-4 text-gray-500">
              <FaMapMarkerAlt />
              <span>{property.location}</span>
            </div>

            <p className="text-gray-600 leading-8 mt-8">
              {property.description ||
                "Discover this beautiful property with modern architecture, spacious rooms and premium finishing. Perfect for families looking for comfort and luxury."}
            </p>

            <div className="grid grid-cols-3 gap-6 mt-10">
              <div className="bg-[#F8F8F8] rounded-2xl p-5 text-center">
                <FaBed className="mx-auto text-2xl text-[#C9A84C]" />
                <h3 className="font-bold mt-3">{property.bedrooms}</h3>
                <p className="text-sm text-gray-500">Bedrooms</p>
              </div>

              <div className="bg-[#F8F8F8] rounded-2xl p-5 text-center">
                <FaBath className="mx-auto text-2xl text-[#C9A84C]" />
                <h3 className="font-bold mt-3">{property.bathrooms}</h3>
                <p className="text-sm text-gray-500">Bathrooms</p>
              </div>

              <div className="bg-[#F8F8F8] rounded-2xl p-5 text-center">
                <FaRulerCombined className="mx-auto text-2xl text-[#C9A84C]" />
                <h3 className="font-bold mt-3">{property.area}</h3>
                <p className="text-sm text-gray-500">Sq Ft</p>
              </div>
            </div>

            <div className="flex gap-5 mt-10">
              <button className="bg-[#C9A84C] hover:bg-[#B69138] text-white px-8 py-4 rounded-full font-semibold transition">
                Contact Agent
              </button>

              <button className="border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-white px-8 py-4 rounded-full font-semibold transition">
                Book Visit
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PropertyDetails;