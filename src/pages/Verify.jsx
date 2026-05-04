import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const Verify = () => {
  const { tranId } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get(`https://bd-gov-cards-server.onrender.com/api/cards/application/${tranId}`)
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, [tranId]);

  if (!data) return <div className="h-screen bg-slate-950 flex items-center justify-center text-white">Verifying...</div>;

  return (
    <div className="min-h-screen bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center flex items-center justify-center p-6">
      {/* Glassmorphism Container */}
      <div className="w-full max-w-sm backdrop-blur-xl bg-white/10 border border-white/20 rounded-[3rem] p-8 shadow-2xl text-center text-white relative overflow-hidden">
        
        {/* Animated Success Badge */}
        <div className="mb-6 flex justify-center">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(34,197,94,0.5)] animate-bounce">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <h2 className="text-2xl font-black mb-1 uppercase tracking-tight">Verified Digital ID</h2>
        <p className="text-green-400 text-xs font-bold uppercase tracking-widest mb-8">Official Document Verified</p>

        {/* Profile Info Section */}
        <div className="space-y-6 text-left bg-black/20 p-6 rounded-3xl border border-white/10">
          <div>
            <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Full Name</p>
            <p className="text-lg font-semibold">{data.applicantName}</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">NID Number</p>
              <p className="font-mono text-sm">{data.nid}</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Card Type</p>
              <p className="font-bold text-green-400 text-sm">{data.cardType}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10">
             <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Transaction ID</p>
             <p className="text-[10px] font-mono text-slate-300 break-all">{data.transactionId}</p>
          </div>
        </div>

        <p className="mt-8 text-[10px] text-slate-400">
          Generated on {new Date(data.appliedDate).toLocaleString()}
        </p>
      </div>
    </div>
  );
};

export default Verify;