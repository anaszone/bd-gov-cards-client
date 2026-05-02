import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

const Register = () => {
  const { registerUser, googleLogin } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;
    
    setError("");

    try {
      const result = await registerUser(email, password, name);
      
      if(result) {
        // success toast
        toast.success("Registration Successful! Please Login.", {
          duration: 3000,
          position: "bottom-center",
        });

        form.reset(); 

        // Thanda mathay delay diye pathano jate user toast-ta dekhe
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      }

    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="max-w-md w-full bg-slate-900/40 border border-slate-800 p-8 rounded-[2.5rem] backdrop-blur-xl">
        <h2 className="text-3xl font-black text-white text-center mb-8 tracking-tighter">
          Create <span className="text-green-500">Account</span>
        </h2>
        
        <form onSubmit={handleRegister} className="space-y-4">
          <input 
            type="text" 
            name="name" 
            placeholder="Full Name" 
            required 
            autoComplete="off"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-3 focus:border-green-500 outline-none transition-all text-white text-sm" 
          />
          <input 
            type="email" 
            name="email" 
            placeholder="Email Address" 
            required 
            autoComplete="off"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-3 focus:border-green-500 outline-none transition-all text-white text-sm" 
          />
          <input 
            type="password" 
            name="password" 
            placeholder="Password" 
            required 
            autoComplete="new-password"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-3 focus:border-green-500 outline-none transition-all text-white text-sm" 
          />
          
          {error && <p className="text-red-500 text-[10px] text-center font-bold">{error}</p>}
          
          <button className="w-full bg-green-600 hover:bg-green-500 py-3 rounded-xl font-bold transition-all text-white text-xs uppercase tracking-widest mt-4">
            Sign Up Now
          </button>
        </form>

        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-slate-800"></div>
          <span className="px-4 text-slate-600 text-[10px] uppercase font-black">OR</span>
          <div className="flex-1 h-px bg-slate-800"></div>
        </div>

        <button 
          onClick={() => googleLogin().then(() => navigate("/"))}
          className="w-full bg-white text-black py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-all text-xs"
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/04/2x/google.png" alt="google" className="w-4 h-4" />
          Continue with Google
        </button>

        <p className="mt-8 text-slate-500 text-xs text-center font-medium">
          Already have an account? <Link to="/login" className="text-green-500 hover:underline font-bold ml-1">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;