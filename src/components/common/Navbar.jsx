import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/images/logo/logo2.png";

function Navbar() {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <nav className="absolute top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-12 py-6">

        {/* Logo */}
        <div className="flex items-center">
          <img
            src={logo}
            alt="GoldHouse Logo"
            className="w-[90px] lg:w-[95px] h-auto object-contain"
          />
        </div>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-[#2B2725]">

          <li>
            <Link
              to="/"
              className="hover:text-[#B07A69] transition"
            >
              Home
            </Link>
          </li>

          <li className="text-[#B07A69]">•</li>

          <li className="cursor-pointer hover:text-[#B07A69] transition">
            About Us
          </li>

          <li className="text-[#B07A69]">•</li>

          <li className="cursor-pointer hover:text-[#B07A69] transition">
            Projects
          </li>

          <li className="text-[#B07A69]">•</li>

          <li className="cursor-pointer hover:text-[#B07A69] transition">
            Services
          </li>

          <li className="text-[#B07A69]">•</li>

          <li className="cursor-pointer hover:text-[#B07A69] transition">
            Pricing
          </li>

          <li className="text-[#B07A69]">•</li>

          <li>
            <Link
              to="/properties"
              className="hover:text-[#B07A69] transition"
            >
              Properties
            </Link>
          </li>

        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-5 text-[#2B2725] relative">

          <span className="flex items-center gap-1 cursor-pointer text-sm font-medium">
            EN <span className="text-xs">▾</span>
          </span>

          <span className="cursor-pointer text-lg">⌕</span>

          {/* Menu Button */}
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="text-2xl cursor-pointer"
          >
            ☰
          </button>

          {/* Dropdown */}
          {showMenu && (
            <div className="absolute right-0 top-12 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">

              <Link
                to="/"
                onClick={() => setShowMenu(false)}
                className="block w-full text-left px-6 py-4 hover:bg-[#FBF5EF] transition"
              >
                Home
              </Link>

              <button
                onClick={() => setShowMenu(false)}
                className="block w-full text-left px-6 py-4 hover:bg-[#FBF5EF] transition"
              >
                About Us
              </button>

              <Link
                to="/properties"
                onClick={() => setShowMenu(false)}
                className="block w-full text-left px-6 py-4 hover:bg-[#FBF5EF] transition"
              >
                Properties
              </Link>

              <button
                onClick={() => setShowMenu(false)}
                className="block w-full text-left px-6 py-4 hover:bg-[#FBF5EF] transition"
              >
                Projects
              </button>

              <button
                onClick={() => setShowMenu(false)}
                className="block w-full text-left px-6 py-4 hover:bg-[#FBF5EF] transition"
              >
                Services
              </button>

              <button
                onClick={() => setShowMenu(false)}
                className="block w-full text-left px-6 py-4 hover:bg-[#FBF5EF] transition"
              >
                Pricing
              </button>

            </div>
          )}

        </div>

      </div>
    </nav>
  );
}

export default Navbar;