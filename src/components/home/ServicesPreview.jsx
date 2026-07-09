import building from "../../assets/icons/building.png";
import shield from "../../assets/icons/shield.png";
import process from "../../assets/icons/process.png";
import insurance from "../../assets/icons/insurance.png";

import ServiceCard from "../common/Card";

const services = [
  {
    icon: building,
    title: "Affordable Property",
    description:
      "We help you manage property taxes with smart and reliable real estate guidance.",
  },
  {
    icon: shield,
    title: "Guaranteed Quality",
    description:
      "We help you manage property taxes with smart and reliable real estate guidance.",
  },
  {
    icon: process,
    title: "Fast and Easy Process",
    description:
      "We help you manage property taxes with smart and reliable real estate guidance.",
  },
  {
    icon: insurance,
    title: "Property Insurance",
    description:
      "We help you manage property taxes with smart and reliable real estate guidance.",
  },
];

function ServicesPreview() {
  return (
    // <section className="w-full bg-[#FBF0E6] py-20">
    // <section className="w-full bg-red-500 pt-4 pb-20">
        <section className="w-full bg-[#FBF0E6] py-8">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-[40px] font-extrabold text-[#241C1A]">
            Our Services
          </h2>

          <p className="mt-3 max-w-[620px] mx-auto text-[15px] leading-6 text-[#555555]">
            Enhance your property buying and selling experience with
            professional real estate solutions tailored to your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-14">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default ServicesPreview;