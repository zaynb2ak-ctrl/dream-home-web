import house from "../../assets/images/stats/about-house.png";
import family1 from "../../assets/images/stats/family1.png";
import family2 from "../../assets/images/stats/family2.png";
import modernHomes from "../../assets/images/stats/waterfront-homes.png";

import StatsCounter from "./StatsCounter";

function AboutPreview() {
  return (
    <section className="w-full bg-[#FBF0E6] py-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* ================= TOP ================= */}
        <div className="grid lg:grid-cols-2 gap-10 mb-10 items-start">
          {/* Left Side */}
          <div>
            <h2 className="text-[2.35rem] lg:text-[2.5rem] font-extrabold leading-[1.15] text-[#241C1A]">
              Your Trusted Real <br />
              Estate Advisors
            </h2>

            {/* Stats */}
            <div className="mt-10">
              <StatsCounter />
            </div>
          </div>

          {/* Right Side */}
          <div className="flex justify-end">
            <div className="w-full max-w-[430px]">
              <p className="text-[13px] leading-[22px] text-[#444444]">
                Find your perfect property with our expert real estate
                solutions. We help families and investors discover modern homes,
                luxury apartments, and premium living spaces with complete trust
                and transparency.
              </p>

              {/* Image Collage */}
              <div className="relative mt-8">
                {/* Top House */}
                <div className="w-full h-[190px] rounded-2xl overflow-hidden">
                  <img
                    src={house}
                    alt="House"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Bottom Images */}
                <div className="grid grid-cols-2 gap-3.5 mt-3.5">
                  <div className="h-[150px] rounded-2xl overflow-hidden">
                    <img
                      src={family1}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="h-[150px] rounded-2xl overflow-hidden">
                    <img
                      src={family2}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Badge */}
                <div className="absolute left-1/2 top-[165px] -translate-x-1/2 -translate-y-1/2 w-[72px] h-[72px] rounded-full bg-[#B8694A] border-[4px] border-[#FBF0E6] shadow-md flex flex-col items-center justify-center z-10">
                  <svg width="20" height="14" viewBox="0 0 24 16" fill="none">
                    <path
                      d="M1 15L8 4L12 10L15 6L23 15"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <span className="text-[6px] font-bold tracking-wider text-white mt-1">
                    GOLDHOUSE
                  </span>

                  <span className="text-[4.5px] tracking-[2px] text-white/90">
                    REAL ESTATE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= BOTTOM ================= */}

        <div className="grid lg:grid-cols-2 gap-10 mt-20 items-start">
          <h2 className="text-[2.35rem] lg:text-[2.5rem] font-extrabold leading-[1.15] text-[#241C1A]">
            Modern Homes Built <br />
            with Smart Technology
          </h2>

          <div className="flex justify-end">
            <p className="w-full max-w-[430px] text-[13px] leading-[22px] text-[#444444]">
              We specialize in designing and building stylish, durable, and
              energy-efficient homes. Our expert team focuses on quality
              construction, elegant interiors, and comfortable living spaces
              tailored to your lifestyle.
            </p>
          </div>
        </div>

        {/* Bottom Image */}

        <div className="mt-14">
          <img
            src={modernHomes}
            alt="Modern Homes"
            className="w-full h-[260px] object-cover rounded-[30px]"
          />
        </div>
      </div>
    </section>
  );
}

export default AboutPreview;
