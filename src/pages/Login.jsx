import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const { loginUser, googleLogin } = useContext(AuthContext); // Context theke nilam
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    try {
      await loginUser(email, password);
      navigate("/");
    } catch (err) {
      setError("Invalid email or password");
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await googleLogin();
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="max-w-md w-full bg-slate-900/40 border border-slate-800 p-8 rounded-[2.5rem] backdrop-blur-xl">
        <h2 className="text-3xl font-black text-white text-center mb-8">Login</h2>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <input type="email" name="email" placeholder="Email" required className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-3 focus:border-green-500 outline-none transition-all" />
          <input type="password" name="password" placeholder="Password" required className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-3 focus:border-green-500 outline-none transition-all" />
          {error && <p className="text-red-500 text-xs text-center">{error}</p>}
          <button className="w-full bg-green-600 hover:bg-green-500 py-3 rounded-xl font-bold transition-all">Sign In</button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-slate-800"></div>
          <span className="px-4 text-slate-500 text-xs uppercase font-bold">OR</span>
          <div className="flex-1 h-px bg-slate-800"></div>
        </div>

        {/* Google Login Button */}
        <button 
          onClick={handleGoogleLogin}
          className="w-full bg-white text-black py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-all"
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/04/2x/google.png" alt="google" className="w-5 h-5" />
          Continue with Google
        </button>

        <p className="mt-6 text-slate-500 text-sm text-center">
          New here? <Link to="/register" className="text-green-500 hover:underline font-bold">Create Account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;