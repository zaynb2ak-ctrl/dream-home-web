import logo from "../../assets/images/logo/logo2.png";

function Footer() {
  return (
    <footer className="w-full bg-[#FBF0E6] border-t border-[#2C2C2C]/10 mt-0">
      <div className="max-w-7xl mx-auto px-10 pt-14 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr] gap-10">
          {/* Left */}
          <div>
            <img src={logo} alt="Logo" className="w-[110px]" />

            <p className="mt-5 text-[14px] leading-6 text-[#666666] max-w-[220px]">
              Our vision is to make all people the best place to live for them.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[16px] font-semibold text-[#26211E]">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-2.5 text-[14px] text-[#666666]">
              <li>Home</li>
              <li>About Us</li>
              <li>Our Team</li>
              <li>Contact Us</li>
              <li>Investment portfolio</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-[16px] font-semibold text-[#26211E]">
              Company
            </h3>

            <ul className="mt-5 space-y-2.5 text-[14px] text-[#666666]">
              <li>How we work</li>
              <li>Capital</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-[16px] font-semibold text-[#26211E]">
              Support
            </h3>

            <ul className="mt-5 space-y-2.5 text-[14px] text-[#666666]">
              <li>FAQs</li>
              <li>Support Centre</li>
              <li>Contact Us</li>
            </ul>
          </div>

          {/* Movement */}
          <div>
            <h3 className="text-[16px] font-semibold text-[#26211E]">
              Movement
            </h3>

            <ul className="mt-5 space-y-2.5 text-[14px] text-[#666666]">
              <li>Whats Real Estate</li>
              <li>Support</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#2C2C2C]/15 mt-12"></div>

        {/* Bottom */}
        <div className="flex justify-end gap-8 mt-6 text-[13px] text-[#A7A7A7]">
          <p>Term & Agreement</p>
          <p>Privacy Policy</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;