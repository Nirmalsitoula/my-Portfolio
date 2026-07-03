import axios from "axios";
import React, { useRef } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const formRef = useRef(null);

  const onSubmit = async (data) => {
    const userInfo = {
      name: data.name,
      email: data.email,
      message: data.message,
    };
    // The link provided in the original code is a placeholder/example URL: [https://getform.io/f/raeqjora](https://getform.io/f/raeqjora)
    // Please ensure you replace this with your actual Getform endpoint when deploying!
    try {
      await axios.post("https://getform.io/f/raeqjora", userInfo);
      toast.success("Your message has been sent");
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  const handleMouseMove = (e) => {
    const form = formRef.current;
    if (!form) return;
    const rect = form.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * 10;
    const rotateY = ((x / rect.width) - 0.5) * 10;

    // Enhanced 3D rotation and scale
    form.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    
    // Strong, cool-toned 3D shadow on hover
    form.style.boxShadow = `${-rotateY * 4}px ${rotateX * 4}px 40px rgba(0, 255, 255, 0.5), ${rotateY * 2}px ${-rotateX * 2}px 25px rgba(255, 0, 255, 0.3)`;
    
    // Dark, rich background on hover
    form.style.background = "linear-gradient(145deg, #1f283e, #3a506b)";
  };

  const handleMouseLeave = () => {
    const form = formRef.current;
    if (!form) return;
    
    // Resetting to the default dark form style
    form.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
    form.style.boxShadow = "0 10px 25px rgba(0,0,0,0.5), 0 6px 10px rgba(0,0,0,0.3)";
    form.style.background = "#2d3748"; // Default dark background
  };

  return (
    <div
      name="Contact"
      // Dark background for the section
      className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-20 bg-gray-900 text-white p-10 rounded-xl"
    >
      <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-600 mb-12 text-center">
        CONTACT ME
      </h1>
      <p className="text-gray-400 text-center max-w-3xl mx-auto mb-16 text-lg md:text-xl leading-relaxed">
        Let's collaborate! Fill out the form below to send me a direct message. I look forward to connecting with you.
      </p>

      <div className="flex justify-center">
        <form
          ref={formRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onSubmit={handleSubmit(onSubmit)}
          className="
            bg-gray-800 p-8 md:p-12 rounded-3xl border border-gray-700
            transform transition-all duration-500
            w-full max-w-lg
          "
          style={{ 
              transformStyle: 'preserve-3d',
              background: "#2d3748" // Initial dark background
            }}
        >
          <h2 className="text-2xl font-semibold mb-8 text-center text-cyan-400 border-b border-gray-700 pb-2">
            Send Encrypted Transmission
          </h2>

          <div className="flex flex-col mb-4">
            <label className="block text-gray-300 mb-2 font-medium">Full Name</label>
            <input
              {...register("name", { required: true })}
              className="
                bg-gray-700/50 rounded-lg border border-gray-600 py-3 px-4 text-white 
                focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors
              "
              type="text"
              placeholder="Enter your full name"
            />
            {errors.name && <span className="text-red-500 text-sm mt-1">Name is required</span>}
          </div>

          <div className="flex flex-col mb-4">
            <label className="block text-gray-300 mb-2 font-medium">Email Address</label>
            <input
              {...register("email", { required: true })}
              className="
                bg-gray-700/50 rounded-lg border border-gray-600 py-3 px-4 text-white 
                focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors
              "
              type="email"
              placeholder="Enter your email address"
            />
            {errors.email && <span className="text-red-500 text-sm mt-1">Email is required</span>}
          </div>

          <div className="flex flex-col mb-8">
            <label className="block text-gray-300 mb-2 font-medium">Message</label>
            <textarea
              {...register("message", { required: true })}
              className="
                bg-gray-700/50 rounded-lg border border-gray-600 py-3 px-4 text-white 
                focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors
                resize-none h-32
              "
              placeholder="Enter your query"
            />
            {errors.message && <span className="text-red-500 text-sm mt-1">Message is required</span>}
          </div>

          <button
            type="submit"
            className="
              bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold 
              rounded-xl px-6 py-3 shadow-lg shadow-purple-500/50
              hover:shadow-cyan-500/50 transition-all duration-300 w-full uppercase 
              tracking-widest transform hover:scale-[1.01]
            "
          >
            SEND a Messagee
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;