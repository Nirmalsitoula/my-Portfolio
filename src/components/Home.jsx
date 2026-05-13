import React from "react";
import pic from "../../public/photo.avif.png";

import { FaSquareFacebook } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";
import { FaTelegram } from "react-icons/fa6";

import { SiMongodb } from "react-icons/si";
import { SiExpress } from "react-icons/si";
import { FaReact } from "react-icons/fa";
import { FaNodeJs } from "react-icons/fa6";

import { ReactTyped } from "react-typed";

function Home() {
  return (
    <>
      <div
        name="Home"
        // Using pt-32 to clear the h-24 Navbar (96px + extra space)
        className="max-w-screen-2xl container mx-auto px-4 md:px-20 pt-32 min-h-screen" 
      >
        <div 
          className="
            flex flex-col md:flex-row items-center md:items-start 
            // Dark, slightly transparent card background
            bg-gray-800/70 rounded-3xl p-8 md:p-12 
            shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-gray-700
            transition-all duration-500
            
            // Floating animation class applied
            animate-float-card 
          "
        >
          {/* Text Section */}
          <div className="md:w-1/2 order-2 md:order-1 space-y-4 text-white">
            <span className="text-2xl md:text-3xl font-light text-gray-300">
              Welcome to My Feed
            </span>

            {/* FIX: Changed space-x-2 to space-x-4 to give more horizontal room for the large text */}
            <div className="flex flex-wrap items-center space-x-4 text-3xl md:text-5xl font-bold">
              <h1 className="text-white">Hello, I'm a</h1>
              <ReactTyped
                // Gradient text for the typed string for the "cool" effect
                className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600"
                strings={["Developer", "Programmer", "Coder", "Nirmal"]}
                typeSpeed={60}
                backSpeed={50}
                loop
              />
            </div>

            <p className="text-sm md:text-md text-justify text-gray-400 leading-relaxed mt-4">
              Who enjoys turning ideas into real working websites and applications.
              I love building clean designs, smooth interfaces, and projects that actually help people.
              Whether it’s front-end or full-stack development, I try to learn something new from every project 
               and make it better than the last one. Coding is something I genuinely enjoy, 
              and I’m always exploring new tools to improve my work.
            </p>

            {/* Social Media Icons & Stack Icons */}
            <div className="flex flex-col md:flex-row justify-between items-center mt-8 space-y-8 md:space-y-0 md:space-x-12">
              
              {/* Social Media Icons */}
              <div className="space-y-3 text-center md:text-left">
                <h1 className="font-bold text-lg text-cyan-400 border-b border-gray-700 pb-1">CONNECT WITH ME</h1>
                <ul className="flex space-x-6 justify-center md:justify-start">
                  {/* Using an anchor for the whole list item for better click area */}
                  <li className="p-2 border border-gray-700 rounded-lg hover:shadow-[0_0_15px_rgba(0,180,255,0.7)] transition-all duration-300">
                    <a href="https://www.facebook.com/nirmal.sitoula.73" target="_blank" rel="noopener noreferrer">
                      <FaSquareFacebook className="text-3xl text-blue-500 hover:text-blue-400 cursor-pointer" />
                    </a>
                  </li>
                  <li className="p-2 border border-gray-700 rounded-lg hover:shadow-[0_0_15px_rgba(0,180,255,0.7)] transition-all duration-300">
                    <a href="https://www.linkedin.com/in/nirmal-sitoula-630b31312/" target="_blank" rel="noopener noreferrer">
                      <FaLinkedin className="text-3xl text-blue-400 hover:text-blue-300 cursor-pointer" />
                    </a>
                  </li>
                  <li className="p-2 border border-gray-700 rounded-lg hover:shadow-[0_0_15px_rgba(255,0,0,0.7)] transition-all duration-300">
                    <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer">
                      <IoLogoYoutube className="text-3xl text-red-600 hover:text-red-500 cursor-pointer" />
                    </a>
                  </li>
                  <li className="p-2 border border-gray-700 rounded-lg hover:shadow-[0_0_15px_rgba(0,255,255,0.7)] transition-all duration-300">
                    <a href="https://t.me/" target="_blank" rel="noopener noreferrer">
                      <FaTelegram className="text-3xl text-cyan-400 hover:text-cyan-300 cursor-pointer" />
                    </a>
                  </li>
                </ul>
              </div>

              {/* Stack Icons */}
              <div className="space-y-3 text-center md:text-left">
                <h1 className="font-bold text-lg text-purple-400 border-b border-gray-700 pb-1">MY CORE STACK</h1>
                <div className="flex space-x-6 justify-center md:justify-start">
                  <SiMongodb className="text-3xl text-green-500 hover:scale-110 duration-300 cursor-pointer p-1 hover:shadow-[0_0_10px_rgba(34,197,94,0.7)] rounded-md" />
                  <SiExpress className="text-3xl text-gray-300 hover:scale-110 duration-300 cursor-pointer p-1 hover:shadow-[0_0_10px_rgba(255,255,255,0.7)] rounded-md" />
                  <FaReact className="text-3xl text-cyan-400 hover:scale-110 duration-300 cursor-pointer p-1 hover:shadow-[0_0_10px_rgba(6,182,212,0.7)] rounded-md" />
                  <FaNodeJs className="text-3xl text-green-700 hover:scale-110 duration-300 cursor-pointer p-1 hover:shadow-[0_0_10px_rgba(22,101,52,0.7)] rounded-md" />
                </div>
              </div>
            </div>
          </div>

          {/* Image Section */}
          <div className="md:w-1/2 md:ml-12 order-1 md:order-2 mt-8 md:mt-0 flex justify-center relative">
            {/* Added a subtle background glow effect behind the image */}
            <div className="absolute w-4/5 h-4/5 bg-purple-500 rounded-full mix-blend-multiply filter blur-2xl opacity-10 animate-pulse-slow"></div>
            
            <img
              src={pic}
              alt="Profile"
              className="
                relative z-10 rounded-full w-[280px] md:w-[400px] h-[280px] md:h-[400px] object-cover
                shadow-2xl 
                // Enhanced ring/border for the high-tech look
                ring-4 ring-cyan-500/50 
                transition-all duration-500 
                hover:ring-8 hover:ring-purple-500/70 hover:shadow-[0_0_30px_rgba(0,255,255,0.8)] hover:scale-[1.03]
              "
            />
          </div>
        </div>
      </div>
      {/* Horizontal rule with a dark, colored line */}
      <hr className="border-gray-700 border-t-2 max-w-screen-2xl container mx-auto" />
      
      {/* Custom Animation Styles */}
      <style jsx="true">{`
        @keyframes pulse-slow {
          0%, 100% {
            transform: scale(1);
            opacity: 0.1;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.25;
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 8s infinite ease-in-out;
        }
        
        // UPDATED FLOATING ANIMATION KEYFRAMES
        @keyframes float-updown {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px); /* Increased float distance from -12px to -20px */
          }
        }
        .animate-float-card {
          animation: float-updown 5s ease-in-out infinite; /* Reduced duration from 6s to 5s for more action */
        }
      `}</style>
    </>
  );
}

export default Home;