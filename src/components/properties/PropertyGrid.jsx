import PropertyCard from "./PropertyCard";

const PropertyGrid = ({ properties, onViewDetails }) => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {properties.map((property) => (
          <PropertyCard
            key={property.id}
            property={property}
            onViewDetails={onViewDetails}
          />
        ))}
      </div>
    </section>
  );
};

export default PropertyGrid;