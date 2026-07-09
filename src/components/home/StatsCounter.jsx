const stats = [
  ["30+", "Satisfied Clients", false],
  ["5k+", "Happy Customers", false],
  ["07+", "Years of Experience", false],
  ["33+", "Projects Successfully", true],
];

function StatsCounter() {
  return (
    <div className="grid grid-cols-2 gap-5 max-w-[460px]">
      {stats.map(([number, title, highlight]) => (
        <div
          key={title}
          className={`${
            highlight ? "bg-[#B8694A] text-white" : "bg-white"
          } rounded-[28px] p-8 border ${
            highlight ? "border-[#B8694A]" : "border-[#ECDFD6]"
          }`}
        >
          <h3
            className={`text-4xl lg:text-5xl font-extrabold leading-none ${
              highlight ? "text-white" : "text-[#B8694A]"
            }`}
          >
            {number}
          </h3>

          <p className="mt-4 text-base font-medium">{title}</p>
        </div>
      ))}
    </div>
  );
}

export default StatsCounter;
