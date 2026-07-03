import React, { useRef } from "react";
import java from "../../public/java.png";
import python from "../../public/python.webp";
import healthsystem from "../../public/img hms8.jpeg";
import trip from "../../public/trip.png";
//import reactjs from "../../public/reactjs.png";
import nodejs from "../../public/node.png";
import Flims from "../../public/Flims.png"

function PortFolio() {
  const cardItem = [
    { id: 1, logo: healthsystem, name: "Health Monotoring system(IOT)", desc: "Focusing on Real-Time Visualization of Human body.", glow: "shadow-green-500/60" },
    { id: 2, logo: trip, name: "Trip Planner", desc: "Guide in your journey.", glow: "shadow-gray-500/60" },
    { id: 3, logo: Flims, name: "Aura Flims", desc: "Expolring the cinematography.", glow: "shadow-cyan-500/60" },
    { id: 4, logo: nodejs, name: "NodeJS", desc: "JavaScript runtime for backend.", glow: "shadow-green-700/60" },
    { id: 5, logo: python, name: "Python", desc: "High-level programming language.", glow: "shadow-yellow-500/60" },
    { id: 6, logo: java, name: "Java", desc: "Object-oriented programming language.", glow: "shadow-red-600/60" },

  ];

  const cardRefs = useRef([]);

  const handleMouseMove = (e, idx) => {
    const card = cardRefs.current[idx];
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * 15;
    const rotateY = ((x / rect.width) - 0.5) * 15;
    
    // Applying the 3D rotation and scale
    card.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;

    // Enhanced 3D Shadow and Background for a cool/dark aesthetic
    card.style.boxShadow = `${-rotateY * 4}px ${rotateX * 4}px 40px rgba(0,255,255,0.4), ${rotateY * 2}px ${-rotateX * 2}px 25px rgba(255,0,255,0.2)`;
    card.style.background = "linear-gradient(135deg, #1f283e, #3a506b)"; // Deep Nebula Gradient
  };

  const handleMouseLeave = (idx) => {
    const card = cardRefs.current[idx];
    card.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
    
    // Resetting to the default dark card shadow
    card.style.boxShadow = "0 10px 25px rgba(0,0,0,0.5), 0 6px 10px rgba(0,0,0,0.3)";
    card.style.background = "#2d3748"; // Dark card default background
  };

  return (
    <div
      name="Portfolio"
      // Dark background for the section
      className="max-w-screen-2xl container mx-auto px-4 md:px-20 mt-10 bg-gray-900 text-white p-10 rounded-xl"
    >
      <div>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600 text-center">
           PORTFOLIO PROJECTS
        </h1>
        <span className="font-semibold text-center block mb-12 text-gray-300 border-b border-cyan-500/50 pb-2">
          Featured Projects & Core Stack
        </span>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cardItem.map(({ id, logo, name, desc, glow }, idx) => (
            <div
              key={id}
              ref={(el) => (cardRefs.current[idx] = el)}
              onMouseMove={(e) => handleMouseMove(e, idx)}
              onMouseLeave={() => handleMouseLeave(idx)}
              className={`
                bg-gray-800 p-6 rounded-xl border border-gray-700
                transform transition-all duration-500 ease-out
                cursor-pointer
                shadow-lg hover:shadow-[0_0_25px_0] ${glow} 
                animate-float-portfolio
              `}
              // Set perspective and initial style for dark card
              style={{ 
                perspective: "1000px",
                transformStyle: 'preserve-3d', 
                background: "#2d3748" 
              }}
            >
              <div className="flex justify-center mb-4">
                <img
                  src={logo}
                  alt={name}
                  // Removed rounded-full for the futuristic box look
                  className="w-24 h-24 p-2 rounded-lg border-2 border-cyan-400/50 shadow-xl object-contain bg-gray-700/50"
                />
              </div>
              <h3 className="text-2xl font-bold text-center mb-2 text-cyan-400">{name}</h3>
              <p className="text-gray-400 text-center mb-6">{desc}</p>
              <div className="flex justify-center gap-4">
                <button className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-5 py-2 rounded-lg shadow-md shadow-purple-500/30 transition-all duration-300 transform hover:scale-[1.05]">
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20"><path d="M2 6a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zm4.5 3.5a1 1 0 000 2h3a1 1 0 000-2h-3z" clipRule="evenodd" fillRule="evenodd"></path></svg>
                    Demo
                  </span>
                </button>
                <button className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold px-5 py-2 rounded-lg shadow-md shadow-cyan-500/30 transition-all duration-300 transform hover:scale-[1.05]">
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.195 1.408l7-3.5a1 1 0 000-1.788l-7-3.5a1 1 0 00-1.195 1.408l7 14z" clipRule="evenodd" fillRule="evenodd"></path></svg>
                    Code
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tailwind CSS Custom Animation for Floating 3D Effect */}
      <style>
        {`
          @keyframes float-portfolio {
            0%, 100% { transform: translateY(0px) translateZ(0); }
            50% { transform: translateY(-7px) translateZ(10px); }
          }
          .animate-float-portfolio {
            animation: float-portfolio 4s ease-in-out infinite;
          }
        `}
      </style>
    </div>
  );
}

export default PortFolio;