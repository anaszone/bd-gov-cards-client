import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import CardSection from "./Cards"; 

const Hero = () => {
  const { user } = useContext(AuthContext);
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <main className="max-w-7xl mx-auto px-6 pt-24 pb-20 text-center">
      {/* --- Badge Title --- */}
      <div className="inline-block px-4 py-1.5 mb-6 border border-green-500/20 bg-green-500/5 rounded-full">
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-green-500">
          Smart Bangladesh 2041 Digital Initiative
        </p>
      </div>

      {/* --- Main Heading --- */}
      <h2 className="text-5xl md:text-8xl font-black tracking-tighter leading-none mb-8">
        Apply for Your <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600">
          Digital Gov Cards
        </span>
      </h2>
      
      <p className="mt-6 text-base md:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
        Access 100+ digital government services across 10 sectors instantly. 
        Secure payment, QR-verified documents, and real-time status tracking.
      </p>

      {/* --- SEARCH BAR (Corrected with value prop) --- */}
      {user && (
        <div className="max-w-xl mx-auto mt-12 mb-4 relative animate-in fade-in zoom-in duration-700">
            <input
              type="text"
              placeholder="Search by card name (e.g. Farmer, Metro, Health)..."
              value={searchTerm} // <--- Eta add kora joruri
              className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-green-500 transition-all shadow-2xl backdrop-blur-md"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
                🔍
            </div>
        </div>
      )}

      <div className="mt-10">
        {user ? (
          <div className="animate-in fade-in slide-in-from-bottom-10 duration-1000">
            {/* Cards receive the searchTerm prop here */}
            <CardSection searchTerm={searchTerm} />
          </div>
        ) : (
          <div className="p-12 border border-slate-800 rounded-[3rem] bg-slate-900/30 backdrop-blur-sm inline-block max-w-lg w-full relative overflow-hidden group">
            <div className="absolute inset-0 bg-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="text-4xl mb-4">🔐</div>
              <p className="text-slate-200 text-xl font-bold mb-2">Access Restricted</p>
              <p className="text-slate-500 text-sm mb-8 leading-relaxed">
                Please login with your official account to start your card application.
              </p>
              <div className="h-1 w-32 bg-gradient-to-r from-transparent via-green-500 to-transparent mx-auto rounded-full shadow-[0_0_20px_rgba(34,197,94,0.8)]"></div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default Hero;