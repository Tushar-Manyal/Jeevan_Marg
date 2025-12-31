// import React from "react";
// import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
// import Header from "./components/Header";
// import HeroSection from "./components/HeroSection";
// import ChurchWebsiteSection from "./components/ChurchWebsiteSection";
// import ChurchWelcomeSection from "./components/ChurchWelcomeSection";
// import ChurchResourcesSection from "./components/ChurchResourcesSection";
// import ChurchCommunitySection from "./components/ChurchCommunitySection";
// import ContactSection from "./components/ContactSection";
// import Footer from "./components/Footer";
// // Add new components for routed pages
// import BlogPage from "./components/BlogPage"; // Create this component
// import About from "./components/About"; // Create this component
// import Sermons from "./components/Sermons"; // Create this component
// import Books from "./components/Books"; // Create this component
// import SermonsList from "./components/SermonsList";
// import JoinCommunity from "./components/JoinCommunity";

// function App() {
//   return (
//     <Router>
//       <div className="min-h-screen bg-gray-100">
//         <Header />
//         <Routes>
//           {/* Home page route */}
//           <Route
//             path="/"
//             element={
//               <>
//                 <HeroSection />
//                 {/* <ChurchWebsiteSection /> */}
//                 <ChurchWelcomeSection />
//                 <ChurchResourcesSection />
//                 <ChurchCommunitySection />
//                 <ContactSection />
//               </>
//             }
//           />
//           {/* Other page routes */}
//           <Route path="/blog" element={<BlogPage />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/community" element={<JoinCommunity />} />
//           <Route path="/resources/sermons" element={<SermonsList />} />
//           <Route path="/resources/books" element={<Books />} />
//           <Route path="/resources/sermons/:bookName" element={<Sermons />} />
//         </Routes>
//         <Footer />
//       </div>
//     </Router>
//   );
// }

// export default App;













import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ChurchWelcomeSection from "./components/ChurchWelcomeSection";
import ChurchResourcesSection from "./components/ChurchResourcesSection";
import ChurchCommunitySection from "./components/ChurchCommunitySection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

import BlogPage from "./components/BlogPage";
import About from "./components/About";
import SermonsList from "./components/SermonsList";
import Books from "./components/Books";
import Sermons from "./components/Sermons";
import JoinCommunity from "./components/JoinCommunity";
import Login from "./components/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminPanel from "./components/AdminPanel"; // We'll create this
import WeeklySchedule from "./components/WeeklySchedule";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Header />
        <Routes>
          <Route path="/login" element={<Login />} />

          {/* Public Pages */}
          <Route path="/" element={
            <>
              <HeroSection />
              <WeeklySchedule/>
              <ChurchWelcomeSection />
              {/* <ChurchResourcesSection /> */}
              <ChurchCommunitySection />
              <ContactSection />
            </>
          } />
          <Route path="/about" element={<About />} />
          <Route path="/community" element={<JoinCommunity />} />

          {/* PROTECTED PAGES - Only logged in users */}
          <Route path="/blog" element={
            <ProtectedRoute>
              <BlogPage />
            </ProtectedRoute>
          } />
          <Route path="/resources/sermons" element={
            <ProtectedRoute>
              <SermonsList />
            </ProtectedRoute>
          } />
          <Route path="/resources/books" element={
            <ProtectedRoute>
              <Books />
            </ProtectedRoute>
          } />
          <Route path="/resources/sermons/:bookName" element={
            <ProtectedRoute>
              <Sermons />
            </ProtectedRoute>
          } />

          {/* ADMIN ONLY */}
          <Route path="/admin" element={
            <ProtectedRoute adminOnly={true}>
              <AdminPanel />
            </ProtectedRoute>
          } />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;