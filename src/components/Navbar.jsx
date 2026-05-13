import React, { useState } from "react";
import pic from "../../public/photo.avif.png";
import { AiOutlineMenu } from "react-icons/ai";
import { IoCloseSharp } from "react-icons/io5";
import { Link } from "react-scroll";

function Navbar() {
  const [menu, setMenu] = useState(false);
  const navItems = [
    { id: 1, text: "Home" },
    { id: 2, text: "About" },
    { id: 3, text: "Portfolio" },
    { id: 4, text: "Experiance" },
    { id: 5, text: "Contact" },
  ];

  return (
    <>
      <div
        className="
          max-w-screen-2xl container mx-auto px-4 md:px-20 h-24 
          // Height changed from h-50 to h-24 (96px) ^^^^^^
          fixed top-0 left-0 right-0 z-50 
          bg-gray-800/90 backdrop-blur-md border-b border-cyan-500/50 
          shadow-[0_4px_15px_rgba(0,255,255,0.3)] text-white 
          transition-all duration-300
        "
      >
        {/* Inner div uses h-full to automatically take the full height of the h-24 container */}
        <div className="flex justify-between items-center h-full"> 
          {/* Logo Section */}
          <div className=" flex space-x-2 items-center">
            {/* Increased image size slightly for the bigger bar */}
            <img src={pic} className="h-12 w-12 rounded-full border-2 border-cyan-400" alt="Profile" /> 
            <h1 className="font-extrabold text-2xl cursor-pointer">
              {/* Increased font size to 2xl */}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Nirmal</span>
              <p className="text-sm font-normal text-gray-400 -mt-1">Web Dev</p>
            </h1>
          </div>
          
          {/* Desktop Navigation */}
          <div>
            <ul className="hidden md:flex space-x-8">
              {navItems.map(({ id, text }) => (
                <li
                  key={id}
                  className="
                    hover:scale-105 duration-200 cursor-pointer 
                    text-gray-200 font-medium tracking-wider text-lg
                    hover:text-cyan-400 hover:shadow-[0_0_5px_rgba(0,255,255,0.5)] 
                    rounded-md p-1
                  "
                >
                  <Link
                    to={text}
                    smooth={true}
                    duration={500}
                    // Adjusted offset to -96 (h-24 height in pixels)
                    offset={-96} 
                    activeClass="text-purple-400 font-bold border-b-2 border-purple-400"
                  >
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
            {/* Mobile Menu Icon */}
            <div onClick={() => setMenu(!menu)} className="md:hidden cursor-pointer text-cyan-400">
              {menu ? <IoCloseSharp size={28} /> : <AiOutlineMenu size={28} />} {/* Increased icon size */}
            </div>
          </div>
        </div>
        
        {/* Mobile Navigation Menu */}
        {menu && (
          // Changed top-20 to top-24 to position correctly below the new h-24 Navbar
          <div className="bg-gray-800/95 absolute top-24 left-0 w-full shadow-lg border-t border-cyan-500/50">
            <ul className="md:hidden flex flex-col h-screen items-center justify-center space-y-6 text-xl">
              {navItems.map(({ id, text }) => (
                <li
                  key={id}
                  className="
                    font-semibold cursor-pointer py-2 px-4 rounded-lg 
                    text-gray-300 hover:text-cyan-400 hover:bg-gray-700/50
                    transition-all duration-300
                  "
                >
                  <Link
                    onClick={() => setMenu(false)} 
                    to={text}
                    smooth={true}
                    duration={500}
                    offset={-96} 
                    activeClass="text-purple-400 font-bold"
                  >
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}

export default Navbar;