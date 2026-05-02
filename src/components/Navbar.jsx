import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext); // googleLogin ekhane dorkar nai jodi amra login page-e pathai

  return (
    <nav className="flex justify-between items-center py-4 px-8 bg-slate-950/80 backdrop-blur-md text-white border-b border-slate-800 sticky top-0 z-50">
      {/* Brand Logo */}
      <Link to="/" className="text-2xl font-black tracking-tighter">
        BD<span className="text-green-500">GOV</span> <span className="font-light text-slate-400 text-lg uppercase tracking-widest ml-1">Cards</span>
      </Link>
      
      <div className="flex items-center gap-6">
        {user ? (
          <div className="flex items-center gap-6">
            {/* My Cards Link */}
            <Link 
              to="/my-cards" 
              className="text-[10px] font-black text-slate-400 hover:text-green-500 transition-colors uppercase tracking-[0.2em]"
            >
              My Cards
            </Link>

            {/* Profile & Logout Section */}
            <div className="flex items-center gap-3 bg-slate-900/50 p-1 pr-4 rounded-full border border-slate-800">
              <img 
                src={user.photoURL || "https://ui-avatars.com/api/?name=" + user.displayName} 
                alt="profile" 
                className="w-8 h-8 rounded-full border border-green-500/50 object-cover" 
              />
              <div className="flex flex-col text-left">
                <span className="text-[10px] hidden lg:block font-bold truncate max-w-[100px]">
                  {user.displayName || "Citizen User"}
                </span>
                <span className="text-[8px] text-green-500 font-bold uppercase tracking-tighter hidden lg:block">Verified</span>
              </div>
              
              <button 
                onClick={logOut} 
                className="ml-2 bg-red-500/5 text-red-500 hover:bg-red-500 hover:text-white px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all"
              >
                Logout
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            {/* Login Link - Ekhon login page-e niye jabe */}
            <Link 
              to="/login"
              className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all"
            >
              Login
            </Link>

            {/* Register Button */}
            <Link 
              to="/register"
              className="bg-green-600 px-5 py-2 rounded-xl font-black hover:bg-green-500 hover:shadow-[0_0_20px_rgba(34,197,94,0.3)] transition-all uppercase text-[10px] tracking-widest"
            >
              Get Started
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;