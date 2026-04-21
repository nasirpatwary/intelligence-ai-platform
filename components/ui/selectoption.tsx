import { useState } from "react";
import { BsGlobe, BsChevronDown } from "react-icons/bs";
import { motion, AnimatePresence } from "framer-motion";

const Selectoption = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("EN");

  const options = [
    { label: "English", value: "EN" },
    { label: "Banglish", value: "BNG" },
  ];

  return (
    <div className="relative inline-block text-left">
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center text-xs gap-2 bg-gray-800 text-gray-300 px-3 py-1 rounded-full border border-gray-700 hover:bg-gray-700 transition-colors outline-none"
      >
        <BsGlobe size={14} />
        <span>{selected}</span>
        <BsChevronDown size={10} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute mt-2 w-32 bg-gray-900 border border-gray-700 rounded-lg shadow-xl z-50 overflow-hidden"
          >
            {options.map((opt) => (
              <div
                key={opt.value}
                onClick={() => {
                  setSelected(opt.value);
                  setIsOpen(false);
                }}
                className="px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 cursor-pointer transition-colors flex justify-between items-center"
              >
                {opt.label}
                {selected === opt.value && <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Close dropdown when clicking outside */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsOpen(false)} 
        />
      )}
    </div>
  );
};

export default Selectoption;