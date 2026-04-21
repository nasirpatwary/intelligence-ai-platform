"use client";
import { useState } from "react";
import { Menu, Search, X } from "lucide-react";
import Selectoption from "../ui/selectoption";
import IntelligenceLogo from "./IntelligenceLogo";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [active, setActive] = useState<string>("home"); // ✅ active state

  const navItems = [
    { name: "Home", id: "home" },
    { name: "Data", id: "data" },
    { name: "AI", id: "ai" },
    { name: "Features", id: "features" },
    { name: "About", id: "about" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900 py-3 px-4 lg:px-0">
      <div className="flex items-center justify-between max-w-5xl mx-auto">

        {/* Logo */}
       <IntelligenceLogo />

        <div className="flex items-center">
          {/* Search */}
          <div className="hidden md:flex text-gray-300 items-center gap-2 bg-white/5 px-3 py-0.5 rounded-full border border-white/10">
            <Search size={14} />
            <input
              type="text"
              placeholder="Search..."
              className="outline-none placeholder:text-sm w-12 focus:w-32 hover:w-32 duration-500 transition-all"
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6 px-6 py-2.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActive(item.id)} // ✅ click handler
                className={`cursor-pointer transition-all text-sm duration-300
                  ${
                    active === item.id
                      ? "text-teal-200 underline underline-offset-8"
                      : "text-gray-400 hover:text-white"
                  }
                `}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center md:gap-4">
          <Selectoption />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-300"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full h-screen bg-gray-900/80 backdrop-blur-md border-b border-gray-100 shadow-2xl transition-all duration-500 ease-in-out origin-top transform ${ isOpen ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0 pointer-events-none" }`}
      >
        <div className="flex flex-col p-4 gap-4">
        <div className="flex text-gray-300 items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
            <Search size={14} />
            <input
              type="text"
              placeholder="Search"
              className="outline-none text-sm w-12 focus:w-32 hover:w-32 duration-500 transition-all"
            />
          </div>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActive(item.id);
                setIsOpen(false);
              }}
              className={`text-left text-sm font-semibold transition-colors py-2
                ${
                  active === item.id
                    ? "text-teal-200"
                    : "text-gray-300 hover:text-white"
                }
              `}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;