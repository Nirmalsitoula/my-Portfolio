import React from "react";
// Assuming paths are correct
import html from "../../public/html.png";
import css from "../../public/css.jpg";
import java from "../../public/java.png";
import javascript from "../../public/javascript.png";
import oracle from "../../public/oracle.png";
import spring from "../../public/spring.png";
import springBoot from "../../public/springBoot.jpg";
import reactjs from "../../public/reactjs.png";
import nodejs from "../../public/node.png";
import mongodb from "../../public/MongoDB.png";
import github from "../../public/github.png";
import python from "../../public/python.webp";

function Experiance() {
  const cardItem = [
    { id: 1, logo: html, name: "HTML5", glow: "shadow-orange-500/50" },
    { id: 2, logo: css, name: "CSS3", glow: "shadow-blue-500/50" },
    { id: 3, logo: java, name: "Java", glow: "shadow-red-500/50" },
    { id: 4, logo: javascript, name: "JavaScript", glow: "shadow-yellow-500/50" },
    { id: 5, logo: oracle, name: "Oracle DB", glow: "shadow-red-700/50" },
    { id: 6, logo: spring, name: "Spring", glow: "shadow-green-500/50" },
    { id: 7, logo: springBoot, name: "Spring Boot", glow: "shadow-green-700/50" },
    { id: 8, logo: reactjs, name: "React js", glow: "shadow-blue-700/50" },
    { id: 9, logo: nodejs, name: "Node js", glow: "shadow-green-700/50" },
    { id: 10, logo: mongodb, name: "Mongo DB", glow: "shadow-green-700/50" },
    { id: 11, logo: github, name: "Git Hub", glow: "shadow-red-300/50" },
    { id: 12, logo: python , name: "Python", glow: "shadow-yellow-700/50" },
    

  ];

  return (
    <div
      name="Experiance"
      // Set dark background for the entire section and enable relative positioning
      className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-16 bg-gray-900 text-white relative overflow-hidden rounded-xl p-8"
    >
      {/* Background Effect Element (Inspired by the mock-up) */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      </div>


      <div className="relative z-10">
        {/* ADDED: text-center class */}
        <h1 className="text-4xl md:text-5xl font-extrabold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600 text-center">
          EXPERIENCES
        </h1>
        {/* ADDED: text-center class */}
        <p className="text-gray-300 text-lg mb-10 text-center">
          I've years of experience in below technologies, forming the core of my development stack.
        </p>

        {/* Card Grid Layout - Adjusting for the 3D grid layout */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 md:gap-8 my-3">
          {cardItem.map(({ id, logo, name, glow }) => (
            <div
              key={id}
              className={`
                flex flex-col items-center justify-center p-4 rounded-xl 
                bg-gray-800/70 border border-gray-700 
                shadow-xl transition-all duration-500 ease-out 
                hover:scale-[1.02] cursor-pointer 
                hover:shadow-[0_0_20px_0] ${glow} 
                animate-float-slow
              `}
              // Added style for 3D depth impression
              style={{ transformStyle: 'preserve-3d', transform: 'translateZ(0)' }}
            >
              <div className="w-16 h-16 md:w-20 md:h-20 mb-3 bg-gray-700 rounded-lg p-2 flex items-center justify-center border border-blue-400/50">
                <img
                  src={logo}
                  className="w-full h-full object-contain filter drop-shadow-lg"
                  alt={name}
                />
              </div>
              <p className="text-sm md:text-lg font-semibold text-gray-200 mt-2">{name}</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Custom CSS for Animations and Blob Effect */}
      <style jsx="true">{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) translateZ(0); }
          50% { transform: translateY(-8px) translateZ(10px); }
        }
        .animate-float-slow {
          animation: float-slow 5s ease-in-out infinite;
        }

        /* For the animated background blobs */
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
            animation-delay: 2s;
        }
      `}</style>
    </div>
  );
}

export default Experiance;