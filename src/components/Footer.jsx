// import React from "react";

// const Footer = () => {
//   return (
//     <footer className="bg-gray-800 text-white py-16">
//       <div className="container mx-auto px-4">
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
//           {/* About Us Section */}
//           <div>
//             <h2 className="text-xl font-semibold mb-4">About Us</h2>
//             <p className="text-gray-300">
//               Jeevan Marg Church is committed to sharing God's love and building
//               a community of faith, hope, and love.
//             </p>
//           </div>

//           {/* Quick Links Section */}
//           <div>
//             <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
//             <ul className="space-y-2">
//               <li>
//                 <a
//                   href="#about"
//                   className="text-gray-300 hover:text-white transition"
//                 >
//                   About
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="#ministries"
//                   className="text-gray-300 hover:text-white transition"
//                 >
//                   Ministries
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="#events"
//                   className="text-gray-300 hover:text-white transition"
//                 >
//                   Events
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="#sermons"
//                   className="text-gray-300 hover:text-white transition"
//                 >
//                   Sermons
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="#give"
//                   className="text-gray-300 hover:text-white transition"
//                 >
//                   Give
//                 </a>
//               </li>
//             </ul>
//           </div>

//           {/* Service Times Section */}
//           <div>
//             <h2 className="text-xl font-semibold mb-4">Service Times</h2>
//             <ul className="space-y-2 text-gray-300">
//               <li>Sunday: 10:00 AM </li>
//               <li>Men's Study: Saturday 8:00 AM</li>
//               <li>Life Groups: Friday 6:30 PM</li>
//             </ul>
//           </div>

//           {/* Newsletter Section */}
//           <div>
//             <h2 className="text-xl font-semibold mb-4">Newsletter</h2>
//             <p className="text-gray-300 mb-4">
//               Subscribe to our newsletter for updates and announcements.
//             </p>
//             <form className="flex flex-col sm:flex-row gap-2">
//               <input
//                 type="email"
//                 placeholder="Your email"
//                 className="px-4 py-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//               <button
//                 type="submit"
//                 className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
//               >
//                 Subscribe
//               </button>
//             </form>
//           </div>
//         </div>

//         {/* Copyright Section */}
//         <div className="pt-8 mt-8 border-t border-gray-700 text-center text-gray-400">
//           © 2025 Jeevan Marg Church. All rights reserved.
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;







// src/components/Footer.jsx   ← PURA REPLACE KAR DE

import React from "react";
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin, Heart, Sparkles } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-b from-gray-900 via-black to-gray-900 text-white overflow-hidden">
      {/* Top Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-amber-600/10 to-transparent pointer-events-none"></div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand & About */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/30">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                Jeevan Marg
              </h3>
            </div>
            <p className="text-gray-300 leading-relaxed max-w-xs">
              A spiritual home where broken hearts are healed, faith is revived, and every soul finds its eternal purpose in Christ.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-amber-500 transition-all hover:scale-110">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-pink-500 transition-all hover:scale-110">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-red-600 transition-all hover:scale-110">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-amber-400">Quick Links</h3>
            <ul className="space-y-4">
              {["Home", "About Us", "Sermons", "Blog", "Events", "Give"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-amber-500 group-hover:w-6 transition-all"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Times */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-amber-400">Service Times</h3>
            <div className="space-y-4 text-gray-300">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-200 rounded-full animate-pulse"></div>
                <div>
                  <p className="font-medium">Sunday Worship</p>
                  <p className="text-sm">10:00 AM - 12:30 PM</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-200 rounded-full animate-pulse delay-75"></div>
                <div>
                  <p className="font-medium">Friday Prayer</p>
                  <p className="text-sm">6:30 PM - 8:30 PM</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-200 rounded-full animate-pulse delay-150"></div>
                <div>
                  <p className="font-medium">Youth Meeting</p>
                  <p className="text-sm">Saturday 5:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold mb-amber-400 mb-6">Get in Touch</h3>
              <div className="space-y-4 text-gray-300">
                <a href="tel:+919876543210" className="flex items-center gap-3 hover:text-amber-400 transition">
                  <Phone className="w-5 h-5" />
                  +91 98765 43210
                </a>
                <a href="mailto:info@jeevanmarg.com" className="flex items-center gap-3 hover:text-amber-400 transition">
                  <Mail className="w-5 h-5" />
                  info@jeevanmarg.com
                </a>
                <a href="#" className="flex items-center gap-3 hover:text-amber-400 transition">
                  <MapPin className="w-5 h-5" />
                  Mumbai, Maharashtra
                </a>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-400 mb-3">Subscribe for blessings & updates</p>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 focus:outline-none focus:border-amber-500 transition"
                />
                <button className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl font-semibold hover:shadow-lg hover:shadow-amber-500/50 transform hover:scale-105 transition-all">
                  Join
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gray-800 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-5 h-5 text-red-500 animate-pulse" />
            <p className="text-gray-400">
              Made with <span className="text-red-500">♥</span> for the Kingdom of God
            </p>
            <Heart className="w-5 h-5 text-red-500 animate-pulse" />
          </div>
          <p className="text-sm text-gray-500">
            © 2025 Jeevan Marg Church. Walking in the Path of Life. All rights reserved.
          </p>
        </div>
      </div>

      {/* Background subtle cross pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="h-full w-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z' fill='%23fbbf24' fill-opacity='0.2'/%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>
    </footer>
  );
};

export default Footer;