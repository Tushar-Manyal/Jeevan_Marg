// // client/src/context/AuthContext.js
// import React, { createContext, useContext, useEffect, useState } from "react";
// import { auth, db } from "../firebase/firebase.js";
// import { onAuthStateChanged, signOut } from "firebase/auth";
// import { doc, getDoc, setDoc } from "firebase/firestore";

// const AuthContext = createContext();

// export const useAuth = () => useContext(AuthContext);

// export const AuthProvider = ({ children }) => {
//   const [currentUser, setCurrentUser] = useState(null);
//   const [userRole, setUserRole] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, async (user) => {
//       if (user) {
//         const userDoc = await getDoc(doc(db, "users", user.uid));
//         const role = userDoc.exists() ? userDoc.data().role : "member";
//         setCurrentUser(user);
//         setUserRole(role);
//       } else {
//         setCurrentUser(null);
//         setUserRole(null);
//       }
//       setLoading(false);
//     });

//     return unsubscribe;
//   }, []);

//   const logout = () => signOut(auth);

//   return (
//     <AuthContext.Provider value={{ currentUser, userRole, logout, loading }}>
//       {!loading && children}
//     </AuthContext.Provider>
//   );
// };




// src/context/AuthContext.jsx   ← REPLACE YOUR FILE WITH THIS EXACT CODE

import React, { createContext, useContext, useEffect, useState } from "react";
import { auth, db } from "../firebase/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { browserLocalPersistence, setPersistence } from "firebase/auth";
  setPersistence(auth, browserLocalPersistence);

const AuthContext = createContext();

// Hook to use auth anywhere
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    auth.persistence?.set?.("LOCAL");  // ye line add kar do
    let mounted = true;

    // Safety timeout — prevents infinite loading if Firebase is blocked/slow
    const timeout = setTimeout(() => {
      if (mounted && loading) {
        console.warn("Firebase took too long → continuing without auth check");
        setLoading(false);
      }
    }, 5000); // 10 seconds max wait

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!mounted) return;

      if (firebaseUser) {
        try {
          const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
          const userData = userDoc.exists() ? userDoc.data() : { role: "member" };
          setUser(firebaseUser);
          setRole(userData.role || "member");
        } catch (err) {
          console.error("Error fetching user role:", err);
          setUser(firebaseUser);
          setRole("member");
        }
      } else {
        setUser(null);
        setRole(null);
      }

      clearTimeout(timeout);
      setLoading(false);
    });

    return () => {
      mounted = false;
      clearTimeout(timeout);
      unsubscribe();
    };
  }, []);

  // Show beautiful loading only while waiting
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-teal-50 to-emerald-100">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-6 animate-spin rounded-full border-4 border-teal-600 border-t-transparent"></div>
          <h2 className="text-3xl font-bold text-teal-800">Jeevan Marg Church</h2>
          <p className="text-teal-600 mt-2">Loading your spiritual home...</p>
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, role, loading: false }}>
      {children}
    </AuthContext.Provider>
  );
};


