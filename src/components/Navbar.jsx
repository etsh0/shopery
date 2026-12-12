import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { LuLeaf, LuMenu, LuX } from "react-icons/lu";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-silver-100 font-poppins">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2.5 text-silver-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
            <LuLeaf className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-[20px] font-semibold tracking-tight">
            Shopery
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `relative py-1 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded ${
                    isActive
                      ? "text-primary after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-primary"
                      : "text-silver-600 hover:text-silver-900"
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/login"
            className="rounded-full border border-silver-200 px-5 py-2 text-[14px] font-medium text-silver-800 transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="rounded-full bg-primary px-5 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-primary-hard focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Register
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex md:hidden items-center justify-center rounded-md p-2 text-silver-700 hover:bg-silver-50 hover:text-silver-900 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {menuOpen ? (
            <LuX className="h-6 w-6" aria-hidden="true" />
          ) : (
            <LuMenu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-silver-100 bg-white px-4 pt-3 pb-5 shadow-lg">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-md px-3 py-2.5 text-[15px] font-medium transition-colors ${
                      isActive
                        ? "bg-success-50 text-primary"
                        : "text-silver-700 hover:bg-silver-50 hover:text-silver-900"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-silver-100 pt-4">
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="w-full rounded-full border border-silver-200 px-5 py-2.5 text-center text-[14px] font-medium text-silver-800 transition-colors hover:border-primary hover:text-primary"
            >
              Login
            </Link>
            <Link
              to="/register"
              onClick={() => setMenuOpen(false)}
              className="w-full rounded-full bg-primary px-5 py-2.5 text-center text-[14px] font-semibold text-white transition-colors hover:bg-primary-hard"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
