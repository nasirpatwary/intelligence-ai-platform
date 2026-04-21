import { BsGlobe } from "react-icons/bs";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";

const Footer = () => {
  return (
    <div className="text-gray-500 mt-20 md:mt-6 text-sm">
      <div className="max-w-5xl mx-auto px-4 lg:px-0">
        <hr className="text-gray-900" />
          <p className="text-center mt-2">
          Thoughtful, quote, is the miensity; its waren for feah and media ph
          defection
        </p>
        <div className="flex flex-col md:flex-row space-y-3 md:space-y-0 items-center justify-between py-6">
          <p>© {new Date().getFullYear()} - intelligence</p>
          <div className="space-x-4">
            <a href="" className="hover:text-gray-300">
              Links
            </a>
            <a href="" className="hover:text-gray-300">
              Data source
            </a>
            <a href="" className="hover:text-gray-300">
              Matect
            </a>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <BsGlobe />
              <span>EN</span>
              <MdOutlineKeyboardArrowDown />
            </div>
            <a href="" className="hover:text-gray-300">
              About
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
