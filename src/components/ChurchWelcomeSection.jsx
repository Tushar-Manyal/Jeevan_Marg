// import React from "react";
// import { useNavigate } from "react-router-dom";

// const ChurchWelcomeSection = () => {
//   const navigate = useNavigate();
//   return (
//     <div className="w-full bg-gray-50 py-16">
//       <div className="max-w-7xl mx-auto px-4">
//         <div className="flex flex-col md:flex-row items-center gap-8">
//           {/* Text Content */}
//           <div className="w-full md:w-1/2 space-y-6">
//             <h1 className="text-4xl font-bold text-gray-900">
//               Welcome to Our Church Family
//             </h1>

//             <p className="text-gray-700 text-lg">
//               At Jeevan Marg Church, we believe in creating a warm and inclusive
//               environment where everyone can experience God's love. Our
//               community is built on faith, fellowship, and service to others.
//             </p>

//             <p className="text-gray-700 text-lg">
//               Whether you're exploring faith for the first time or looking for a
//               new church home, we invite you to join us and be part of our
//               growing family.
//             </p>

//             <div className="pt-4">
//               <button
//                 onClick={() => navigate("/about")}
//                 className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-8 rounded-full transition duration-300"
//               >
//                 Learn More About Us
//               </button>
//             </div>
//           </div>

//           {/* Image */}
//           <div className="w-full md:w-1/2">
//             <div className="bg-gray-200 rounded-lg overflow-hidden">
//               <img
//                 src="/src/assets/bible.jpg"
//                 alt="Church pastor"
//                 className="w-full h-full object-cover"
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChurchWelcomeSection;



// src/components/ChurchWelcomeSection.jsx   ← PURA REPLACE KAR DE

import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Users, Sparkles, Church as ChurchIcon } from "lucide-react";

const ChurchWelcomeSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-b from-white via-amber-50/30 to-white">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z' fill='%23f59e0b'/%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/30">
                <ChurchIcon className="w-9 h-9 text-white" />
              </div>
              <span className="text-amber-600 font-semibold text-lg uppercase tracking-wider">Welcome Home</span>
            </div> */}

            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
              Welcome to <br />
              <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">
                Jeevan Marg Church
              </span>
            </h1>

            <p className="text-xl text-gray-700 leading-relaxed">
              We are a vibrant family of believers walking together on the Path of Life. Here, every soul is valued, every heart is healed, and every life is transformed by the love of Jesus Christ.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed">
              Whether you're new to faith, returning after a long time, or looking for a spiritual home — you belong here. Come as you are, and experience the presence of God in a warm, loving community.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 pt-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate("/about")}
                className="group relative px-10 py-5 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-lg rounded-full shadow-2xl hover:shadow-amber-500/50 transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  <Users className="w-6 h-6" />
                  Learn More About Us
                </span>
                {/* <Sparkles className="absolute -top-6 -right-6 w-20 h-20 text-white/20 group-hover:text-white/40 transition-all" /> */}
              </motion.button>
{/* 
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white border-2 border-amber-500 text-amber-600 font-bold text-lg rounded-full hover:bg-amber-50 transition-all duration-300 flex items-center justify-center gap-3"
              >
                <Heart className="w-6 h-6" />
                Plan Your Visit
              </motion.button> */}
            </div>
          </motion.div>

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/src/assets/bible.jpg"
                alt="Jeevan Marg Church Family"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            </div>

            {/* Floating elements */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full opacity-20 blur-xl"
            />
            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full opacity-20 blur-xl"
            />
          </motion.div>
        </div>

        {/* Bottom decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <p className="text-2xl text-gray-700 font-medium italic">
            "You make known to me the path of life; in your presence there is fullness of joy." 
            <span className="block text-amber-600 mt-2 font-bold">— Psalm 16:11</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ChurchWelcomeSection;