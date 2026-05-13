import React, { useRef } from "react";

function About() {
  // Enhanced card items with specific glow colors for better visual distinction
  const items = [
    {
      title: "Education",
      icon: "🎓",
      description:
        "B.Sc in Computer Science, Itahari International College, 2024. Completed undergraduate studies focusing on web development and IT fundamentals. Also completed training in PL Multimedia, 2022.",
      glow: "shadow-yellow-500/50",
    },
    {
      title: "Professional Experience",
      icon: "🏢",
      description:
        "Web Developer at Apps crafter (2024 - Present). Developed e-commerce web apps, optimized frontend performance, and implemented smooth UI/UX features.",
      glow: "shadow-cyan-500/50",
    },
    {
      title: "Skills & Expertise",
      icon: "💻",
      description:
        "Java, Python, JavaScript, React.js, Node.js, Express.js, MongoDB, UI/UX Design (Wireframing & Prototyping), Problem-solving, Communication.",
      glow: "shadow-purple-500/50",
    },
    {
      title: "Achievements & Awards",
      icon: "🏆",
      description:
        "Built multiple full-stack projects showcasing MERN expertise. Recognized for creative UI/UX designs and open-source contributions.",
      glow: "shadow-red-500/50",
    },
  ];

  const cardRefs = useRef([]);

  const handleMouseMove = (e, idx) => {
    const card = cardRefs.current[idx];
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * 15;
    const rotateY = ((x / rect.width) - 0.5) * 15;

    // Enhanced 3D rotation and scale
    card.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    
    // Stronger, cool-toned 3D shadow
    card.style.boxShadow = `${-rotateY * 4}px ${rotateX * 4}px 40px rgba(0, 180, 255, 0.4), ${rotateY * 2}px ${-rotateX * 2}px 25px rgba(150, 0, 255, 0.2)`;
    
    // Dark, rich background on hover
    card.style.background = "linear-gradient(135deg, #1f283e, #3a506b)"; 
  };

  const handleMouseLeave = (idx) => {
    const card = cardRefs.current[idx];
    card.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
    
    // Resetting to the default dark card style
    card.style.boxShadow = "0 10px 25px rgba(0,0,0,0.5), 0 6px 10px rgba(0,0,0,0.3)";
    card.style.background = "#2d3748"; // Dark card default background
  };

  return (
    <div
      name="About"
      // Dark background for the entire section
      className="max-w-screen-2xl container mx-auto px-4 md:px-20 mt-20 bg-gray-900 text-white p-10 rounded-xl"
    >
      <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600 mb-12 text-center">
         ABOUT ME
      </h1>
      
      <p className="text-gray-300 text-center max-w-3xl mx-auto mb-16 text-lg md:text-xl leading-relaxed">
        Hello, I'm <span className="font-semibold text-cyan-400">Nirmal</span>, a passionate Web Developer
        specializing in **MERN Stack**. I create visually stunning web applications
        and interactive projects that leave a lasting impression.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {items.map((item, idx) => (
          <div
            key={idx}
            ref={(el) => (cardRefs.current[idx] = el)}
            onMouseMove={(e) => handleMouseMove(e, idx)}
            onMouseLeave={() => handleMouseLeave(idx)}
            className={`
              bg-gray-800 p-6 md:p-8 rounded-xl border border-gray-700
              transform transition-all duration-500 ease-out
              cursor-pointer
              shadow-lg hover:shadow-[0_0_20px_0] ${item.glow}
              animate-float-about
            `}
            style={{ 
              perspective: "1000px", 
              transformStyle: 'preserve-3d',
              background: "#2d3748" // Initial dark background
            }}
          >
            <div className="text-6xl mb-4 flex justify-center text-cyan-400">{item.icon}</div>
            <h3 className="text-xl font-bold text-center mb-3 text-white">
              {item.title}
            </h3>
            <p className="text-gray-400 text-center leading-relaxed text-sm">{item.description}</p>
          </div>
        ))}
      </div>

      {/* Tailwind CSS Custom Animation for Floating 3D Effect */}
      <style>
        {`
          @keyframes float-about {
            0%, 100% { transform: translateY(0px) translateZ(0); }
            50% { transform: translateY(-8px) translateZ(10px); }
          }
          .animate-float-about {
            animation: float-about 4s ease-in-out infinite;
          }
        `}
      </style>
    </div>
  );
}

export default About;