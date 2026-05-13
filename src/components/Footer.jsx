import React from "react";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";

function Footer() {
  return (
    <>
      {/* Replaced <hr> with a thick, glowing divider */}
      <div className="max-w-screen-2xl container mx-auto px-4 md:px-20">
        <div className="w-full h-1 bg-gradient-to-r from-purple-600 via-cyan-500 to-purple-600 opacity-70 rounded-full my-10"></div>
      </div>
      
      <footer className="py-12 bg-gray-900 text-white">
        <div className="max-w-screen-2xl container mx-auto px-4 md:px-20">
          <div className=" flex flex-col items-center justify-center">
            
            {/* Social Icons Section */}
            <div className="flex space-x-6 mb-8">
              {/* Facebook - Blue Glow */}
              <a href="https://www.facebook.com/nirmal.sitoula.73" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-gray-800 border border-gray-700 hover:shadow-[0_0_15px_rgba(0,180,255,0.7)] transition-all duration-300 transform hover:scale-110">
                <FaFacebook size={24} className="text-blue-500" />
              </a>
              {/* Twitter - Cyan Glow */}
              <a href="#" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-gray-800 border border-gray-700 hover:shadow-[0_0_15px_rgba(0,255,255,0.7)] transition-all duration-300 transform hover:scale-110">
                <FaTwitter size={24} className="text-cyan-400" />
              </a>
              {/* Instagram - Purple/Pink Glow */}
              <a href="#" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-gray-800 border border-gray-700 hover:shadow-[0_0_15px_rgba(255,0,255,0.7)] transition-all duration-300 transform hover:scale-110">
                <FaInstagram size={24} className="text-pink-500" />
              </a>
              {/* LinkedIn - Blue Glow */}
              <a href="#" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-gray-800 border border-gray-700 hover:shadow-[0_0_15px_rgba(0,120,255,0.7)] transition-all duration-300 transform hover:scale-110">
                <FaLinkedinIn size={24} className="text-blue-600" />
              </a>
            </div>

            {/* Copyright and Partner Text */}
            <div className="mt-4 border-t border-gray-700 pt-6 flex flex-col items-center w-full">
              <p className="text-sm text-gray-400 mb-2">
                &copy; {new Date().getFullYear()} Your Company. All rights reserved.
              </p>
              <p className="text-sm text-gray-400">
                Built with ⚡ and supported by <span className="text-red-500">❤️</span> <span className="text-cyan-400 font-semibold">Nirmal</span>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;