// import React, { useState } from "react";

// const Header = () => {
//   const [isResourcesOpen, setIsResourcesOpen] = useState(false);

//   // Toggle dropdown for click support (useful for mobile)
//   const toggleResources = () => {
//     setIsResourcesOpen(!isResourcesOpen);
//   };

//   return (
//     <header className="bg-white shadow-md mt-8">
//       <div className="container mx-auto px-4 py-4 flex justify-between items-center">
//         <div className="flex items-center">
//           <span className="text-blue-600 text-2xl font-bold">✝</span>
//           <h1 className="ml-2 text-xl font-bold text-gray-800">Jeevan Marg</h1>
//         </div>
//         <nav className="flex space-x-6 items-center relative">
//           <a href="/" className="text-gray-600 hover:text-blue-600">
//             Home
//           </a>
//           <a href="/blog" className="text-gray-600 hover:text-blue-600">
//             Blog
//           </a>

//           {/* Resources Dropdown */}
//           <div className="relative">
//             <button
//               className="text-gray-600 hover:text-blue-600 focus:outline-none"
//               // onMouseEnter={() => setIsResourcesOpen(true)}
//               // onMouseLeave={() => setIsResourcesOpen(false)}
//               onClick={toggleResources}
//               aria-expanded={isResourcesOpen}
//               aria-haspopup="true"
//             >
//               Resources
//             </button>

//             {isResourcesOpen && (
//               <div
//                 className="absolute z-10 w-48 top-full left-0 mt-2 bg-white border rounded-lg shadow-lg"
//                 onMouseEnter={() => setIsResourcesOpen(true)}
//                 onMouseLeave={() => setIsResourcesOpen(false)}
//               >
//                 <a
//                   href="/resources/sermons"
//                   className="block px-4 py-2 text-gray-600 hover:bg-gray-100"
//                   onClick={() => setIsResourcesOpen(false)}
//                 >
//                   Sermons
//                 </a>
//                 <a
//                   href="/resources/books"
//                   className="block px-4 py-2 text-gray-600 hover:bg-gray-100"
//                   onClick={() => setIsResourcesOpen(false)}
//                 >
//                   Books
//                 </a>
//               </div>
//             )}
//           </div>

//           <a href="/about" className="text-gray-600 hover:text-blue-600">
//             About
//           </a>
//           <a href="/community" className="text-gray-600 hover:text-blue-600">
//             Community
//           </a>
//         </nav>
//       </div>
//     </header>
//   );
// };

// export default Header;











//!new code
// import React, { useState } from "react";
// import { Menu, X, ChevronDown, Plus } from "lucide-react";
// import { TbFishChristianity } from "react-icons/tb";


// const Header = () => {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [isResourcesOpen, setIsResourcesOpen] = useState(false);

//   return (
//     <header className="bg-transparent shadow-sm fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-opacity-90 transition-all">
//       <div className="container mx-auto px-6 py-4 flex justify-between items-center">
//         {/* Logo */}
//         <div className="flex items-center cursor-pointer select-none">
//           <span className="text-blue-600 text-3xl font-bold"><TbFishChristianity />
// </span>
//           <h1 className="ml-2 text-3xl font-extrabold text-gray-800 tracking-wide">
//             Jeevan Marg
//           </h1>
//         </div>

//         {/* Desktop Menu */}
//         <nav className="hidden md:flex space-x-8 items-center text-gray-600 font-medium relative">
//           <a href="/" className="hover:text-blue-600 transition-colors">Home</a>
//           <a href="/blog" className="hover:text-blue-600 transition-colors">Blog</a>

//           {/* Resources Dropdown */}
//           <div className="relative">
//             <button
//               className="flex items-center gap-1 hover:text-blue-600 transition-colors"
//               onClick={() => setIsResourcesOpen(!isResourcesOpen)}
//             >
//               Resources <ChevronDown size={16} />
//             </button>

//             {isResourcesOpen && (
//               <div className="absolute z-20 w-48 top-full left-0 mt-2 bg-white border rounded-xl shadow-xl overflow-hidden animate-fadeIn">
//                 <a
//                   href="/resources/sermons"
//                   className="block px-4 py-3 hover:bg-gray-100 transition"
//                   onClick={() => setIsResourcesOpen(false)}
//                 >
//                   Sermons
//                 </a>
//                 <a
//                   href="/resources/books"
//                   className="block px-4 py-3 hover:bg-gray-100 transition"
//                   onClick={() => setIsResourcesOpen(false)}
//                 >
//                   Books
//                 </a>
//               </div>
//             )}
//           </div>

//           <a href="/about" className="hover:text-blue-600 transition-colors">About</a>
//           <a href="/community" className="hover:text-blue-600 transition-colors">Community</a>
//         </nav>

//         {/* Mobile Menu Toggle */}
//         <button
//           className="md:hidden text-gray-700"
//           onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//         >
//           {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       {isMobileMenuOpen && (
//         <div className="md:hidden bg-white w-full px-6 pb-6 shadow-md animate-slideDown">
//           <a href="/" className="block py-3 border-b">Home</a>
//           <a href="/blog" className="block py-3 border-b">Blog</a>

//           {/* Mobile Resources */}
//           <div>
//             <button
//               className="w-full flex justify-between items-center py-3 border-b"
//               onClick={() => setIsResourcesOpen(!isResourcesOpen)}
//             >
//               Resources <ChevronDown size={18} />
//             </button>

//             {isResourcesOpen && (
//               <div className="pl-4 animate-fadeIn">
//                 <a href="/resources/sermons" className="block py-3 border-b">Sermons</a>
//                 <a href="/resources/books" className="block py-3 border-b">Books</a>
//               </div>
//             )}
//           </div>

//           <a href="/about" className="block py-3 border-b">About</a>
//           <a href="/community" className="block py-3">Community</a>
//         </div>
//       )}

//       {/* Animations */}
//       <style>
//         {`
//           .animate-fadeIn {
//             animation: fadeIn 0.2s ease-out;
//           }
//           .animate-slideDown {
//             animation: slideDown 0.3s ease-out;
//           }
//           @keyframes fadeIn {
//             from { opacity: 0; transform: translateY(-5px); }
//             to { opacity: 1; transform: translateY(0); }
//           }
//           @keyframes slideDown {
//             from { opacity: 0; height: 0; }
//             to { opacity: 1; height: auto; }
//           }
//         `}
//       </style>
//     </header>
//   );
// };

// export default Header;











import React, { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { TbFishChristianity } from "react-icons/tb";
import { Link } from "react-router-dom";   // ← ADD THIS

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);

  return (
    <header className="bg-white/50 shadow-sm fixed top-0 left-0 w-full z-50 backdrop-blur-md transition-all">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center cursor-pointer select-none">
          <TbFishChristianity className="text-orange-500 text-3xl" />
          <h1 className="ml-2 text-3xl font-extrabold text-gray-800 tracking-wide">
            Jeevan Marg
          </h1>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-8 items-center text-gray-700 font-medium">
          <Link to="/" className="hover:text-blue-600 transition">Home</Link>
          <Link to="/blog" className="hover:text-blue-600 transition">Blog</Link>

          <div className="relative">
            <button
              className="flex items-center gap-1 hover:text-blue-600 transition"
              onClick={() => setIsResourcesOpen(!isResourcesOpen)}
            >
              Resources <ChevronDown size={16} />
            </button>

            {isResourcesOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border overflow-hidden">
                <Link
                  to="/resources/sermons"
                  className="block px-4 py-3 hover:bg-gray-100"
                  onClick={() => setIsResourcesOpen(false)}
                >
                  Sermons
                </Link>
                <Link
                  to="/resources/books"
                  className="block px-4 py-3 hover:bg-gray-100"
                  onClick={() => setIsResourcesOpen(false)}
                >
                  Books
                </Link>
              </div>
            )}
          </div>

          <Link to="/about" className="hover:text-blue-600 transition">About</Link>
          <Link to="/community" className="hover:text-blue-600 transition">Community</Link>
        </nav>

        <button
          className="md:hidden text-gray-700"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <Link to="/" className="block py-3 px-6 border-b">Home</Link>
          <Link to="/blog" className="block py-3 px-6 border-b">Blog</Link>
          <Link to="/resources/sermons" className="block py-3 px-6 border-b">Sermons</Link>
          <Link to="/resources/books" className="block py-3 px-6 border-b">Books</Link>
          <Link to="/about" className="block py-3 px-6 border-b">About</Link>
          <Link to="/community" className="block py-3 px-6">Community</Link>
        </div>
      )}
    </header>
  );
};

export default Header;