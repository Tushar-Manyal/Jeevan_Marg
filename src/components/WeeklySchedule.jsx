// src/components/WeeklySchedule.jsx

import React from "react";
import { motion } from "framer-motion";
import { Clock, Users, BookOpen, Heart, Music, Coffee } from "lucide-react";

const scheduleData = [
  {
    day: "Sunday",
    time: "10:00 AM - 12:30 PM",
    event: "Main Worship Service",
    description: "Powerful praise, worship & Word",
    icon: <Heart className="w-8 h-8" />,
    color: "from-amber-400 to-orange-500",
  },
  {
    day: "Monday",
    time: "7:00 PM - 8:30 PM",
    event: "Bible Study",
    description: "Deep dive into God's Word together",
    icon: <BookOpen className="w-8 h-8" />,
    color: "from-blue-500 to-indigo-600",
  },
  {
    day: "Wednesday",
    time: "7:30 PM - 9:00 PM",
    event: "Prayer Meeting",
    description: "Corporate prayer & intercession",
    icon: <Users className="w-8 h-8" />,
    color: "from-purple-500 to-pink-600",
  },
  {
    day: "Friday",
    time: "6:30 PM - 8:30 PM",
    event: "Youth Fellowship",
    description: "Fun, worship & teaching for young hearts",
    icon: <Music className="w-8 h-8" />,
    color: "from-green-500 to-teal-600",
  },
  {
    day: "Saturday",
    time: "8:00 AM - 9:30 AM",
    event: "Men's Breakfast & Study",
    description: "Fellowship over food & Scripture",
    icon: <Coffee className="w-8 h-8" />,
    color: "from-red-500 to-pink-500",
  },
];

const WeeklySchedule = () => {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Our Weekly Schedule
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join us as we gather throughout the week for worship, prayer, study, and fellowship. There's a place for everyone at Jeevan Marg.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {scheduleData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-90`}></div>
              
              <div className="relative z-10 p-8 text-white">
                <div className="flex items-center justify-between mb-6">
                  <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-sm">
                    {item.icon}
                  </div>
                  <span className="text-5xl font-bold opacity-20">{index + 1}</span>
                </div>

                <h3 className="text-2xl font-bold mb-2">{item.event}</h3>
                <p className="text-lg opacity-90 mb-4">{item.description}</p>

                <div className="flex items-center gap-3 text-white/90">
                  <Clock className="w-5 h-5" />
                  <span className="font-medium">{item.time}</span>
                </div>

                <div className="mt-6 pt-6 border-t border-white/30">
                  <p className="text-3xl font-bold">{item.day}</p>
                </div>
              </div>

              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-white/10 scale-0 group-hover:scale-100 transition-transform duration-700 rounded-2xl"></div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 text-lg">
            All are welcome! Come as you are and experience the presence of God.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default WeeklySchedule;