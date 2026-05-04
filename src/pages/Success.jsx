import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { QRCodeSVG } from "qrcode.react";
import html2canvas from "html2canvas";

const Success = () => {
  const { tranId } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get(`https://bd-gov-cards-server.onrender.com/api/cards/application/${tranId}`)
      .then((res) => setData(res.data))
      .catch((err) => console.log("Fetch Error:", err));
  }, [tranId]);

  const handleDownload = async () => {
    const cardElement = document.getElementById("digital-card");
    if (!cardElement) return;

    try {
      const canvas = await html2canvas(cardElement, {
        scale: 3,
        useCORS: true,
        // Hex color use korle html2canvas oklch error dibe na
        backgroundColor: "#020617", 
      });

      const link = document.createElement("a");
      link.download = `${data.applicantName}_BD_GovCard.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (err) {
      console.error("Download Error:", err);
      alert("Download failed. Attempting with standard print instead.");
    }
  };

  if (!data)
    return (
      <div className="h-screen flex items-center justify-center bg-[#020617] text-white">
        <p className="animate-pulse">Loading Card Data...</p>
      </div>
    );

  // Rejected UI
  if (data.status === "rejected") {
    return (
      <div className="h-screen bg-[#020617] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 bg-red-500/20 text-red-500 rounded-full flex items-center justify-center mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2 uppercase">Application Rejected</h2>
        <p className="text-slate-400 max-w-sm mb-8">Your application for {data.cardType} was not approved.</p>
        <Link to="/" className="bg-red-600 text-white px-8 py-3 rounded-xl font-bold">Back to Home</Link>
      </div>
    );
  }

  // Pending UI
  if (data.status === "pending") {
    return (
      <div className="h-screen bg-[#020617] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 bg-yellow-500/20 text-yellow-500 rounded-full flex items-center justify-center mb-6 animate-pulse">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2 uppercase">Verification Pending</h2>
        <p className="text-slate-400 max-w-sm mb-8">Admin is currently reviewing your NID details.</p>
        <button onClick={() => window.location.reload()} className="bg-yellow-600 text-white px-8 py-3 rounded-xl font-bold">Refresh Status</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] flex flex-col items-center py-12 px-6">
      
      {/* Wrapper with Hex background to avoid oklch error */}
      <div id="digital-card" className="p-8 bg-[#020617] rounded-[3rem]">
        <div className="bg-white text-black w-full max-w-md rounded-[2.5rem] overflow-hidden shadow-2xl border-b-[8px] border-[#16a34a]">
          
          {/* Header */}
          <div className="bg-[#15803d] p-6 text-white text-center relative overflow-hidden">
            <h2 className="text-xl font-black uppercase tracking-tighter">Government of Bangladesh</h2>
            <p className="text-[10px] font-bold opacity-90 tracking-widest mt-1 uppercase">Digital Identity Card</p>
          </div>

          {/* Body */}
          <div className="p-8 relative">
            <div className="flex justify-between items-start mb-10">
              <div className="space-y-1 text-left">
                <p className="text-[10px] uppercase text-[#94a3b8] font-extrabold tracking-widest">Card Type</p>
                <h3 className="text-2xl font-black text-[#15803d] leading-none">{data.cardType}</h3>
                <div className="h-1 w-12 bg-[#22c55e] rounded-full mt-2"></div>
              </div>

              <div className="p-2 bg-[#f8fafc] rounded-xl border-2 border-[#f1f5f9]">
                <QRCodeSVG
                  value={`http://localhost:5173/verify/${data.transactionId}`}
                  size={70}
                  level={"H"}
                />
              </div>
            </div>

            <div className="space-y-6 text-left">
              <div>
                <p className="text-[10px] uppercase text-[#94a3b8] font-extrabold tracking-widest">Applicant Name</p>
                <p className="text-xl font-bold uppercase tracking-tight text-[#1e293b]">{data.applicantName}</p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-[10px] uppercase text-[#94a3b8] font-extrabold tracking-widest">NID Number</p>
                  <p className="font-mono text-lg font-black text-[#334155]">{data.nid}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase text-[#94a3b8] font-extrabold tracking-widest">Issue Date</p>
                  <p className="font-bold text-[#334155] text-sm">
                    {new Date(data.appliedDate || Date.now()).toLocaleDateString("en-GB", {
                      day: '2-digit', month: 'short', year: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#f8fafc] p-4 border-t border-[#f1f5f9] flex flex-col items-center">
            <p className="text-[8px] font-black text-[#cbd5e1] uppercase tracking-widest">Transaction ID</p>
            <p className="text-[10px] font-mono font-bold text-[#94a3b8]">{data.transactionId}</p>
          </div>
        </div>
      </div>

      {/* Buttons - standard Tailwind classes are fine here as they are NOT inside #digital-card */}
      <div className="flex flex-col sm:flex-row gap-4 mt-10 w-full max-w-md px-4">
        <button
          onClick={handleDownload}
          className="flex-1 bg-green-600 text-white px-6 py-4 rounded-2xl font-black shadow-lg hover:bg-green-700 transition-all uppercase text-[10px] tracking-widest"
        >
          Download Card Image
        </button>
        <button
          onClick={() => window.print()}
          className="flex-1 bg-slate-800 text-white px-6 py-4 rounded-2xl font-black text-center hover:bg-slate-700 transition-all uppercase text-[10px] tracking-widest border border-slate-700"
        >
          Print System
        </button>
      </div>
      
      <Link to="/" className="mt-6 text-slate-500 hover:text-white text-xs font-bold uppercase tracking-widest">
        Back to Home
      </Link>
    </div>
  );
};

export default Success;