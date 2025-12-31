// src/components/About.jsx

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Church, Heart, Users, Sparkles, Globe, BookOpen, Hand, Star } from "lucide-react";

const About = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const values = [
    {
      icon: <Heart className="w-12 h-12 text-red-500" />,
      title: "Love & Compassion",
      description: "We believe in showing God's unconditional love to all, just as Jesus did for us.",
    },
    {
      icon: <BookOpen className="w-12 h-12 text-blue-500" />,
      title: "Word-Centered Teaching",
      description: "Our foundation is built on the timeless truth of Scripture, guiding our daily lives.",
    },
    {
      icon: <Users className="w-12 h-12 text-green-500" />,
      title: "Community & Fellowship",
      description: "We are family in Christ, supporting one another in faith and life.",
    },
    {
      icon: <Globe className="w-12 h-12 text-purple-500" />,
      title: "Global Outreach",
      description: "Spreading the Gospel to all nations, as commanded by our Lord.",
    },
  ];

  const leaders = [
    {
      name: "Pastor John Doe",
      role: "Senior Pastor",
      image: "/src/assets/pastor-john.jpg", // Replace with real image
      bio: "With 20 years of ministry, Pastor John leads with passion and wisdom.",
    },
    {
      name: "Worship Leader Jane Smith",
      role: "Worship Director",
      image: "/src/assets/jane-smith.jpg",
      bio: "Jane brings hearts closer to God through anointed worship.",
    },
    {
      name: "Youth Pastor Mike Johnson",
      role: "Youth Ministry Leader",
      image: "/src/assets/mike-johnson.jpg",
      bio: "Igniting young hearts for Christ with energy and truth.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      {/* Hero Banner */}
      <section className="relative h-[70vh] flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: "url('/src/assets/church-community.jpg')" }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40"></div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="relative z-10 text-center text-white px-6"
        >
          <motion.div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-white/20 backdrop-blur-md mb-6">
            <Church className="w-20 h-20 text-amber-300" strokeWidth={1.5} />
          </motion.div>
          <h1 className="text-5xl md:text-5xl font-bold mb-4">About Jeevan Marg Church</h1>
          <p className="text-xl md:text-3xl font-light">The Path of Life in Christ - A Family United in Faith, Hope, and Love</p>
        </motion.div>
        {/* <Sparkles className="absolute top-10 right-10 w-24 h-24 text-white/30 animate-pulse" /> */}
      </section>

      {/* Mission Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h2 className="text-4xl font-bold mb-6 text-gray-800">Our Mission</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              At Jeevan Marg Church, we are dedicated to leading people into a growing relationship with Jesus Christ, equipping believers to serve, and impacting our community and the world with the love of God.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Inspired by Psalm 16:11 - "You make known to me the path of life; in your presence there is fullness of joy; at your right hand are pleasures forevermore."
            </p>
          </div>
          <motion.img
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            src="/src/assets/church-mission.jpg"
            alt="Our Mission"
            className="rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-500"
          />
        </motion.div>
      </section>

      {/* History Section */}
      <section className="py-24 px-6 bg-gradient-to-r from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12 text-gray-800">Our Wonderful Journey</h2>
          <motion.div className="grid md:grid-cols-3 gap-8">
            {[
              { year: "2005", event: "Founded with 20 members in a small home group" },
              { year: "2010", event: "Built our first church building through faith and community support" },
              { year: "2020", event: "Launched online ministry, reaching thousands during challenging times" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-shadow"
              >
                <h3 className="text-5xl font-bold text-amber-500 mb-4">{item.year}</h3>
                <p className="text-gray-700 text-lg">{item.event}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Our Core Values</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group text-center p-6 rounded-3xl bg-white shadow-lg hover:bg-amber-50 transition-all hover:shadow-2xl"
            >
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                {value.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-24 px-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Our Leadership Team</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {leaders.map((leader, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="text-center"
              >
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-64 h-64 mx-auto rounded-full object-cover shadow-2xl hover:scale-105 transition-transform duration-500"
                />
                <h3 className="text-2xl font-bold mt-6 text-gray-800">{leader.name}</h3>
                <p className="text-amber-500 font-medium mb-4">{leader.role}</p>
                <p className="text-gray-600 max-w-md mx-auto">{leader.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-r from-amber-500 to-orange-600 text-white text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl font-bold mb-6">Join Our Family</h2>
          <p className="text-xl mb-8">Experience the love of Christ and find your place in our community.</p>
          <button className="bg-white text-amber-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-shadow hover:shadow-lg">
            Visit Us This Sunday
          </button>
        </motion.div>
      </section>
    </div>
  );
};

export default About;