// import { Navigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// export default function ProtectedRoute({ children, adminOnly = false }) {
//   const { user, role, loading } = useAuth();

//   if (loading) return <div className="text-center py-20">Loading...</div>;
//   if (!user) return <Navigate to="/login" />;
//   if (adminOnly && role !== "admin") return <Navigate to="/" />;

//   return children;
// }





// src/components/ProtectedRoute.jsx
// import React from "react";
// import { Navigate, useLocation } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// export default function ProtectedRoute({ children, adminOnly = false }) {
//   const auth = useAuth();
//   const location = useLocation();   // ← THIS CAPTURES CURRENT URL

//   // If context not loaded → show loading
//   if (!auth || auth.loading === undefined) {
//     return <div className="flex justify-center items-center h-screen text-xl">Loading...</div>;
//   }

//   const { user, role, loading } = auth;

//   if (loading) {
//     return <div className="flex justify-center items-center h-screen text-xl">Loading...</div>;
//   }

//   if (!user) {
//     // This is what you want: redirect to login if not logged in
// return <Navigate to="/login" state={{ from: location.pathname }} replace />;  }

//   if (adminOnly && role !== "admin") {
//     return <Navigate to="/" />;
//   }

//   return children;
// }









// import React from "react";// import React from "react";
// import { Navigate, useLocation } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// export default function ProtectedRoute({ children }) {
//   const { user, loading } = useAuth();
//   const location = useLocation();

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-teal-50 to-emerald-100">
//         <div className="text-center">
//           <div className="w-16 h-16 border-8 border-teal-600 border-t-transparent rounded-full animate-spin mb-4"></div>
//           <p className="text-2xl font-bold text-teal-800">Jeevan Marg Church</p>
//           <p className="text-teal-600">Loading your content...</p>
//         </div>
//       </div>
//     );
//   }

//   if (!user) {
//     return <Navigate to="/login" state={{ from: location.pathname }} replace />;
//   }

//   return children;
// }






// import React from "react";
// import { Navigate, useLocation } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// export default function ProtectedRoute({ children, adminOnly = false }) {
//   const { user, role, loading } = useAuth();
//   const location = useLocation();

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-teal-50 to-emerald-100">
//         <div className="text-center">
//           <div className="w-16 h-16 border-8 border-teal-600 border-t-transparent rounded-full animate-spin mb-4"></div>
//           <p className="text-xl font-bold text-teal-800">Welcome back...</p>
//         </div>
//       </div>
//     );
//   }

//   if (!user) {
//     return <Navigate to="/login" state={{ from: location.pathname }} replace />;
//   }

//   if (adminOnly && role !== "admin") {
//     return <Navigate to="/" replace />;
//   }

//   return children;
// }








// src/components/ProtectedRoute.jsx   ← YE PURA REPLACE KAR DE
import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const auth = useAuth();  // ← SAFE WAY — direct destructuring mat kar
  const location = useLocation();

  if (!auth) {
    return <div className="flex justify-center items-center h-screen">Auth loading...</div>;
  }

  const { user, role, loading } = auth;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-teal-50 to-emerald-100">
        <div className="text-center">
          <div className="w-16 h-16 border-8 border-teal-600 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-xl font-bold text-teal-800">Welcome back to Jeevan Marg...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (adminOnly && role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}