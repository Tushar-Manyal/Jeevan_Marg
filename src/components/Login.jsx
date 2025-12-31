// // client/src/components/Login.jsx
// import { useState } from "react";
// import { auth, db } from "../firebase/firebase";
// import { signInWithEmailAndPassword } from "firebase/auth";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       await signInWithEmailAndPassword(auth, email, password);
//       navigate("/dashboard");
//     } catch (err) {
//       alert(err.message);
//     }
//   };

//   return (
//     <form onSubmit={handleLogin}>
//       <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} required />
//       <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} required />
//       <button type="submit">Login</button>
//     </form>
//   );
// }








// first the basic ui
// import React from "react";
// import { useState } from "react";
// import { auth } from "../firebase/firebase";
// import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
// import { doc, setDoc } from "firebase/firestore";
// import { db } from "../firebase/firebase";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [isSignup, setIsSignup] = useState(false);
//   const navigate = useNavigate();

//   const handleAuth = async (e) => {
//     e.preventDefault();
//     try {
//       if (isSignup) {
//         const res = await createUserWithEmailAndPassword(auth, email, password);
//         await setDoc(doc(db, "users", res.user.uid), {
//           email,
//           role: "member"
//         });
//       } else {
//         await signInWithEmailAndPassword(auth, email, password);
//       }
//       navigate("/");
//     } catch (err) {
//       alert(err.message);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <div className="bg-white p-8 rounded-lg shadow-lg w-96">
//         <h2 className="text-2xl font-bold mb-6">{isSignup ? "Sign Up" : "Login"}</h2>
//         <form onSubmit={handleAuth}>
//           <input
//             type="email"
//             placeholder="Email"
//             className="w-full p-3 border mb-4 rounded"
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             className="w-full p-3 border mb-4 rounded"
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />
//           <button className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700">
//             {isSignup ? "Create Account" : "Login"}
//           </button>
//         </form>
//         <p className="mt-4 text-center">
//           {isSignup ? "Already have account? " : "No account? "}
//           <button
//             onClick={() => setIsSignup(!isSignup)}
//             className="text-blue-600 underline"
//           >
//             {isSignup ? "Login" : "Sign Up"}
//           </button>
//         </p>
//       </div>
//     </div>
//   );
// }









// // new ui design for login
// import React, { useState } from "react";
// import { auth } from "../firebase/firebase";
// import {
//   signInWithEmailAndPassword,
//   createUserWithEmailAndPassword,
//   GoogleAuthProvider,
//   signInWithPopup,
// } from "firebase/auth";
// import { doc, setDoc } from "firebase/firestore";
// import { db } from "../firebase/firebase";
// import { useNavigate } from "react-router-dom";

// import { Bird, Flower, Sparkles, UserCheck } from "lucide-react"; // Optional icons

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [isSignup, setIsSignup] = useState(false);
//   const navigate = useNavigate();

//   const handleAuth = async (e) => {
//     e.preventDefault();
//     try {

        
//   // In your Login.jsx → add this check
// if (isSignup && password.length < 6) {
//   alert("Password must be at least 6 characters");
//   return;
// }
//       if (isSignup) {
//         const res = await createUserWithEmailAndPassword(auth, email, password);
//         await setDoc(doc(db, "users", res.user.uid), {
//           email,
//           role: "member",
//           createdAt: new Date(),
//         });
//       } else {
//         await signInWithEmailAndPassword(auth, email, password);
//       }
//       navigate("/");
//     } catch (err) {
//   if (err.code === "auth/email-already-in-use") {
//     alert("This email is already registered. Please login.");
//   } else if (err.code === "auth/weak-password") {
//     alert("Password should be at least 6 characters");
//   } else if (err.code === "auth/invalid-email") {
//     alert("Please enter a valid email");
//   } else {
//     alert(err.message);
//   }
// }
//   };





//   const handleGoogleSignIn = async () => {
//     const provider = new GoogleAuthProvider();
//     try {
//       const res = await signInWithPopup(auth, provider);
//       const user = res.user;
//       await setDoc(doc(db, "users", user.uid), {
//         email: user.email,
//         displayName: user.displayName,
//         role: "member",
//         createdAt: new Date(),
//       }, { merge: true });
//       navigate("/");
//     } catch (err) {
//       alert(err.message);
//     }
//   };

//   return (
//     <div className="min-h-screen flex bg-gray-50 mt-10">
//       {/* Left Side - Illustration */}
//       <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-emerald-100 via-teal-100 to-cyan-100 relative overflow-hidden items-center justify-center">
//         <div className="absolute inset-0 bg-white/10 backdrop-blur-3xl"></div>
        
//         <div className="relative z-10 text-center px-12">
//           {/* Beautiful Bird Illustration */}
//           <div className="mb-8 flex justify-center">
//             <div className="relative">
            
//               <UserCheck  className="w-32 h-32 text-teal-600 drop-shadow-2xl" strokeWidth={1.5} />
//               <div className="absolute -top-8 -left-6 animate-pulse">
//                 <Flower className="w-3 h-3 text-teal-400" />
//               </div>
//               <div className="absolute -top-4 -right-8">
//                 <Flower className="w-4 h-4 text-teal-600" />
//               </div>
//               <div className="absolute bottom-0 left-8">
//                 <Flower className="w-5 h-5 text-teal-500" />
//               </div>
//             </div>
//           </div>

//           <h1 className="text-5xl font-bold text-gray-800 mb-4">Praise God</h1>
//           <p className="text-lg text-gray-700 leading-relaxed max-w-md mx-auto">
//             Maecenas mattis egestas
//           </p>
//           <p className="text-sm text-gray-600 italic mt-2">
//             Erdum et malesuada fames ac ante ipsum primis in faucibus suspendisse porta.
//           </p>

//           <div className="flex justify-center mt-12 space-x-2">
//             {[0, 1, 2].map((i) => (
//               <div
//                 key={i}
//                 className={`w-2 h-2 rounded-full bg-white/60 ${i === 1 ? "w-8" : ""}`}
//               />
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Right Side - Login Form */}
//       <div className="w-full lg:w-1/2 flex items-center justify-center px-8">
//         <div className="max-w-md w-full space-y-8">
//           {/* Logo for Mobile */}
//           <div className="text-center lg:hidden">
//             <h1 className="text-4xl font-bold text-gray-800">Praise God</h1>
//           </div>

//           <div>
//             <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
//             Welcome to Jeevan Marg
//             </h2>
//             <p className="mt-2 text-center text-sm text-gray-600">
//               {isSignup ? "Create your account" : "Sign in to your account"}
//             </p>
//           </div>

//           <form className="mt-8 space-y-6" onSubmit={handleAuth}>
//             <div className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">
//                   Username or Email
//                 </label>
//                 <input
//                   type="text"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
//                   placeholder="David Brooks"
//                   required
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700">
//                   Password
//                 </label>
//                 <input
//                   type="password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
//                   placeholder="••••••••"
//                   required
//                 />
//               </div>

//               <div className="flex items-center justify-between">
//                 <div className="text-sm">
//                   <a href="#" className="font-medium text-teal-600 hover:text-teal-500">
//                     Forgot password?
//                   </a>
//                 </div>
//               </div>
//             </div>

//             <button
//               type="submit"
//               className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition duration-200 transform hover:scale-105"
//             >
//               {isSignup ? "Create Account" : "Sign In"}
//             </button>

//             <div className="mt-6">
//               <div className="relative">
//                 <div className="absolute inset-0 flex items-center">
//                   <div className="w-full border-t border-gray-300" />
//                 </div>
//                 <div className="relative flex justify-center text-sm">
//                   <span className="px-2 bg-white text-gray-500">or</span>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 onClick={handleGoogleSignIn}
//                 className="mt-4 w-full inline-flex justify-center items-center px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
//               >
//                 <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
//                   <path
//                     fill="#4285F4"
//                     d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
//                   />
//                   <path
//                     fill="#34A853"
//                     d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
//                   />
//                   <path
//                     fill="#FBBC05"
//                     d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
//                   />
//                   <path
//                     fill="#EA4335"
//                     d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
//                   />
//                 </svg>
//                 Sign in with Google
//               </button>
//             </div>

//             <p className="mt-8 text-center text-sm text-gray-600">
//               {isSignup ? "Already a Lovebird? " : "New Lovebird? "}
//               <button
//                 type="button"
//                 onClick={() => setIsSignup(!isSignup)}
//                 className="font-medium text-teal-600 hover:text-teal-500 underline-offset-4 hover:underline"
//               >
//                 {isSignup ? "Sign In" : "Create Account"}
//               </button>
//             </p>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }














// import React, { useState } from "react";
// import { auth, db } from "../firebase/firebase";
// import {
//   signInWithEmailAndPassword,
//   createUserWithEmailAndPassword,
//   GoogleAuthProvider,
//   signInWithPopup,
// } from "firebase/auth";
// import { doc, setDoc } from "firebase/firestore";
// import { useNavigate, useLocation } from "react-router-dom"; // ← Added useLocation

// import { Bird, Flower, UserCheck } from "lucide-react";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [isSignup, setIsSignup] = useState(false);

//   const navigate = useNavigate();
//   const location = useLocation();

//   // THIS IS THE MAGIC LINE → remembers where user came from
//   const redirectPath = location.state?.from || "/";

//   const handleAuth = async (e) => {
//     e.preventDefault();

//     // Password validation
//     if (isSignup && password.length < 6) {
//       alert("Password must be at least 6 characters");
//       return;
//     }

//     try {
//       if (isSignup) {
//         const res = await createUserWithEmailAndPassword(auth, email, password);
//         await setDoc(doc(db, "users", res.user.uid), {
//           email,
//           role: "member",
//           createdAt: new Date(),
//         });
//       } else {
//         await signInWithEmailAndPassword(auth, email, password);
//       }

//       // GO BACK TO THE PAGE USER WANTED (Blog, Sermons, etc.)
//       navigate(redirectPath);

//     } catch (err) {
//       if (err.code === "auth/email-already-in-use") {
//         alert("This email is already registered. Please login.");
//       } else if (err.code === "auth/weak-password") {
//         alert("Password should be at least 6 characters");
//       } else if (err.code === "auth/invalid-email") {
//         alert("Please enter a valid email");
//       } else {
//         alert(err.message || "Something went wrong");
//       }
//     }
//   };

//   const handleGoogleSignIn = async () => {
//     const provider = new GoogleAuthProvider();
//     try {
//       const res = await signInWithPopup(auth, provider);
//       const user = res.user;
//       await setDoc(doc(db, "users", user.uid), {
//         email: user.email,
//         displayName: user.displayName,
//         role: "member",
//         createdAt: new Date(),
//       }, { merge: true });

//       // Also redirect to the original page after Google login
//       navigate(redirectPath);

//     } catch (err) {
//       alert(err.message || "Google sign-in failed");
//     }
//   };

import React, { useState } from "react";
import { auth, db } from "../firebase/firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate, useLocation } from "react-router-dom";   // ← useLocation added
import { Bird, Flower, UserCheck } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const redirectPath = location.state?.from || "/";   // ← THIS IS THE KEY

  const handleAuth = async (e) => {
    e.preventDefault();
    if (isSignup && password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }
    try {
      if (isSignup) {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        await setDoc(doc(db, "users", res.user.uid), { email, role: "member", createdAt: new Date() });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      navigate(redirectPath);   // ← GO TO BLOG/SERMONS PAGE
    } catch (err) {
      alert(err.message);
    }
  };

  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const res = await signInWithPopup(auth, provider);
      await setDoc(doc(db, "users", res.user.uid), { email: res.user.email, role: "member" }, { merge: true });
      navigate(redirectPath);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-50 mt-10">
      {/* Left Side - Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-emerald-100 via-teal-100 to-cyan-100 relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-white/10 backdrop-blur-3xl"></div>
        
        <div className="relative z-10 text-center px-12">
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <UserCheck className="w-32 h-32 text-teal-600 drop-shadow-2xl" strokeWidth={1.5} />
              <div className="absolute -top-8 -left-6 animate-pulse">
                <Flower className="w-3 h-3 text-teal-400" />
              </div>
              <div className="absolute -top-4 -right-8">
                <Flower className="w-4 h-4 text-teal-600" />
              </div>
              <div className="absolute bottom-0 left-8">
                <Flower className="w-5 h-5 text-teal-500" />
              </div>
            </div>
          </div>

          <h1 className="text-5xl font-bold text-gray-800 mb-1">Praise God</h1>
          <p className="text-lg text-gray-700 leading-relaxed max-w-md mx-auto">
            Maecenas mattis egestas
          </p>
          <p className="text-sm text-gray-600 italic mt-2">
            Erdum et malesuada fames ac ante ipsum primis in faucibus suspendisse porta.
          </p>

          <div className="flex justify-center mt-12 space-x-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full bg-white/60 ${i === 1 ? "w-8" : ""}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center lg:hidden">
            <h1 className="text-3xl font-extrabold text-gray-800">Praise God</h1>
          </div>

          <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              Welcome to Jeevan Marg
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              {isSignup ? "Create your account" : "Sign in to your account"}
            </p>
          </div>

          <form className="mt-8 space-y-6" onSubmit={handleAuth}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Username or Email
                </label>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="David Brooks"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="••••••••"
                  required
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="text-sm">
                  <a href="#" className="font-medium text-teal-600 hover:text-teal-500">
                    Forgot password?
                  </a>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition duration-200 transform hover:scale-105"
            >
              {isSignup ? "Create Account" : "Sign In"}
            </button>

            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">or</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="mt-4 w-full inline-flex justify-center items-center px-4 py-3 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
              >
                <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Sign in with Google
              </button>
            </div>

            <p className="mt-8 text-center text-sm text-gray-600">
              {isSignup ? "Already a Lovebird? " : "New Lovebird? "}
              <button
                type="button"
                onClick={() => setIsSignup(!isSignup)}
                className="font-medium text-teal-600 hover:text-teal-500 underline-offset-4 hover:underline"
              >
                {isSignup ? "Sign In" : "Create Account"}
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}