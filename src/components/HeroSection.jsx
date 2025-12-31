// import React from "react";
// import { useNavigate } from "react-router-dom";

// const HeroSection = () => {
//   const navigate = useNavigate();
//   return (
//     <section
//       className="bg-cover bg-center h-[600px] mt-16" // Reduced height to 500px
//       style={{
//         backgroundImage: `url("/src/assets/church.jpeg")`,
//       }}
//     >
//       <div className="container mx-auto px-4 h-full flex items-center justify-center text-center text-white">
//         <div>
//           <h2 className="text-4xl md:text-5xl font-bold mb-4 ">
//             Welcome to Jeevan Marg Church
//           </h2>
//           <p className="text-lg md:text-xl mb-6">
//             A place where faith meets community. Join us in our <br />
//             journey of worship, fellowship, and spiritual growth.
//           </p>
//           <div className="space-x-4">
//             <button
//               onClick={() => navigate("/community")}
//               className="bg-white text-blue-600 px-6 py-3 rounded-full hover:bg-gray-200"
//             >
//               Join Our Community
//             </button>
//             <button className="bg-white text-blue-600 px-6 py-3 rounded-full hover:bg-gray-200">
//               Watch Latest Sermon
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;



// src/components/HeroSection.jsx   ← PURA REPLACE KAR DE

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Church, Heart, Users, Sparkles } from "lucide-react";

const HeroSection = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden mt-8">
      {/* Background Image with Dark Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url("/src/assets/church.jpeg")`,
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/40 to-black/60"></div>
        
        {/* Subtle animated particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white/20 rounded-full"
              initial={{ y: -100, opacity: 0 }}
              animate={{
                y: [null, 1000],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 15 + Math.random() * 10,
                repeat: Infinity,
                delay: Math.random() * 10,
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: 0,
              }}
            />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 h-full flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center max-w-5xl"
        >
          {/* Church Icon with Glow */}
          <motion.div
            initial={{ scale: 0 }}
            animate={isVisible ? { scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-8"
          >
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full  shadow-2xl shadow-amber-500/50">
              <Church className="w-12 h-12 text-orange-500" strokeWidth={2} />
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Jeevan Marg Church
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-xl md:text-2xl text-gray-200 mb-10 font-light tracking-wide"
          >
            Where broken hearts find healing, lost souls find home,
            <br className="hidden md:block" />
            and every life discovers its divine purpose in Christ.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 1.1 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <button
              onClick={() => navigate("/community")}
              className="group relative px-10 py-5 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-lg rounded-full shadow-2xl hover:shadow-amber-500/50 transform hover:scale-105 transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-3">
                <Users className="w-6 h-6" />
                Join Our Family
              </span>
              <Sparkles className="absolute -top-4 -right-4 w-16 h-16 text-white/20 group-hover:text-white/40 transition-all" />
            </button>

            <button className="px-10 py-5 bg-white/10 backdrop-blur-md border-2 border-white/30 text-white font-bold text-lg rounded-full hover:bg-white/20 transition-all duration-300 flex items-center gap-3">
              <Heart className="w-6 h-6 text-red-400" />
              Watch Latest Sermon
            </button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 0.6, y: [0, 10, 0] } : {}}
            transition={{
              opacity: { delay: 2 },
              y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          >
            <div className="w-8 h-12 border-2 border-white/50 rounded-full flex justify-center">
              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1 h-4 bg-white/70 rounded-full mt-3"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;