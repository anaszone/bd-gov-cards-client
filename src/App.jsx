import { useContext, useEffect, useState } from "react";
import { AuthContext } from "./context/AuthContext";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Success from "./pages/Success";
import AdminDashboard from "./pages/AdminDashboard";
import MyCards from "./pages/MyCards";
import VerifyCard from "./pages/VerifyCard";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const { loading } = useContext(AuthContext);
  const [showError, setShowError] = useState(false);

  // Path check korar logic-ta ekta function-e niye ashlam
  const checkIsPublicPage = () => {
    const path = window.location.pathname;
    // Login, Register ebong Verify page (Dynamic ID sho) bypass hobe
    return path === "/login" || path === "/register" || path.startsWith("/verify/");
  };

  useEffect(() => {
    const isPublicPage = checkIsPublicPage();

    const timer = setTimeout(() => {
      // Jodi 12 second por-o loading thake ebong public page na hoy, tobei error dekhabo
      if (loading && !isPublicPage) {
        setShowError(true);
      }
    }, 12000); 

    return () => clearTimeout(timer);
  }, [loading]);

  const isPublicPage = checkIsPublicPage();

  // 1. Initial Loading Screen Fix: 
  // Public page (Verify/Login/Register) e thakle loading screen asbe na, jate background data fetch-e jhamela na hoy
  if (loading && !showError && !isPublicPage) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-slate-950 text-white">
        <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="animate-pulse tracking-widest text-[10px] uppercase font-bold text-green-500">
          Loading BD GOV Services...
        </p>
      </div>
    );
  }

  return (
    <Router>
      <Toaster position="bottom-center" reverseOrder={false} />
      
      <div className="min-h-screen bg-slate-950 text-white selection:bg-green-500/30">
        <Navbar />

        {/* 2. Error Screen Logic: Shudhu Home page-e timeout hole dekhabe */}
        {showError && loading && window.location.pathname === "/" ? (
          <div className="flex flex-col items-center justify-center mt-32 text-center p-6">
            <div className="text-4xl mb-4">🛰️</div>
            <p className="text-xl font-black uppercase text-red-500">
              Firebase Connection Timeout!
            </p>
            <p className="text-slate-400 text-sm mt-2 max-w-xs">
              We couldn't reach the server. Please check your internet or
              Firebase configuration.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 px-6 py-2 bg-slate-900 border border-slate-800 rounded-full text-xs font-bold hover:bg-slate-800 transition-all"
            >
              Retry Connection
            </button>
          </div>
        ) : (
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/payment/success/:tranId" element={<Success />} />
            <Route path="/admin-control" element={<AdminDashboard />} />
            <Route path="/my-cards" element={<MyCards />} />
            <Route path="/verify/:tranId" element={<VerifyCard />} />
          </Routes>
        )}
      </div>
    </Router>
  );
}

export default App;