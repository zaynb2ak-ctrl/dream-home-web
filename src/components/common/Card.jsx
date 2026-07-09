function ServiceCard({ icon, title, description }) {
  return (
    <div className="bg-[#B47762] rounded-[26px] px-7 py-6 flex items-center gap-7">

      {/* Icon Box */}
      <div className="w-[110px] h-[110px] bg-white rounded-[22px] flex items-center justify-center shrink-0">
        <img
          src={icon}
          alt={title}
          className="w-[54px] h-[54px] object-contain"
        />
      </div>

      {/* Content */}
      <div className="flex-1">
        <h3 className="text-white text-[18px] font-bold leading-none">
          {title}
        </h3>

        <p className="mt-3 text-white/90 text-[13px] leading-5 max-w-[250px]">
          {description}
        </p>
      </div>

    </div>
  );
}

export default ServiceCard;