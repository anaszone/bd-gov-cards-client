import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import html2canvas from "html2canvas";

const VerifyCard = () => {
  const { tranId } = useParams();
  const [verificationData, setVerificationData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const cardRef = useRef(null);

  useEffect(() => {
    const verify = async () => {
      try {
        // Ager line: const res = await axios.get(`https://bd-gov-cards-server.onrender.com/api/cards/verify-card/${tranId}`);
        const res = await axios.get(
          `https://bd-gov-cards-server.onrender.com/api/cards/verify-card/${tranId}`,
        );
        if (res.data && res.data.success) {
          setVerificationData(res.data.data);
        } else {
          setError("Record not found.");
        }
      } catch (err) {
        setError("Connection Failed. Make sure you are on the same WiFi.");
      } finally {
        setLoading(false);
      }
    };
    verify();
  }, [tranId]);

  // --- IMPROVED DOWNLOAD LOGIC FOR MOBILE ---
  // VerifyCard.jsx er download function-ta eibhabe update koro:
  const downloadCard = async () => {
    if (!cardRef.current) return;

    try {
      const canvas = await html2canvas(cardRef.current, {
        useCORS: true,
        allowTaint: true, // Eita true koro
        scale: 1.5, // Scale 3 theke 1.5 koro jate mobile memory-te jayga pay
        backgroundColor: "#ffffff",
      });

      // Blob method use korle mobile-e failure rate kom hoy
      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `BD_CARD_${tranId}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url); // Memory clean kora
      }, "image/png");
    } catch (err) {
      console.error("Download Error:", err);
      alert("Mobile Security Block: Please take a screenshot instead.");
    }
  };

  if (loading)
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-start p-4 pt-10 font-sans">
      <div className="w-full max-w-sm">
        {error ? (
          <div className="bg-white rounded-3xl p-8 text-center border-t-8 border-red-500 shadow-2xl">
            <div className="text-4xl mb-4">❌</div>
            <h2 className="text-xl font-bold text-slate-800 uppercase">
              Invalid Record
            </h2>
            <p className="text-slate-500 text-sm mt-2">{error}</p>
          </div>
        ) : (
          <>
            <div className="flex flex-col items-center">
              {/* Card Ref Container */}
              <div
                ref={cardRef}
                className="bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200 w-full"
              >
                <div className="bg-green-700 p-4 flex items-center justify-between">
                  <div className="text-white">
                    <h1 className="text-[12px] font-black leading-tight uppercase">
                      Government of Bangladesh
                    </h1>
                    <p className="text-[7px] font-bold opacity-80 uppercase tracking-tighter">
                      Digital Identity Verification
                    </p>
                  </div>
                  <div className="bg-white px-2 py-1 rounded shadow-sm">
                    <span className="text-green-700 font-black text-[10px]">
                      BD GOV
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="space-y-3">
                      <div>
                        <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">
                          Name
                        </p>
                        <p className="text-lg font-black text-slate-900 uppercase leading-none">
                          {verificationData?.name}
                        </p>
                      </div>
                      <div>
                        <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">
                          NID Number
                        </p>
                        <p className="text-sm font-bold text-slate-800 tracking-widest">
                          ●●●●●●{verificationData?.nid?.toString().slice(-4)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-100">
                    <div>
                      <p className="text-[8px] text-slate-400 font-bold uppercase">
                        Type
                      </p>
                      <p className="font-bold text-slate-800 text-[10px] uppercase">
                        {verificationData?.type}
                      </p>
                    </div>
                    <div>
                      <p className="text-[8px] text-slate-400 font-bold uppercase">
                        Issue Date
                      </p>
                      <p className="font-bold text-slate-800 text-[10px]">
                        {new Date(
                          verificationData?.issueDate,
                        ).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-center pt-2">
                    <div className="bg-green-50 px-4 py-1 rounded-full border border-green-200">
                      <span className="text-green-700 font-black text-[8px] uppercase">
                        Official QR Verified Record
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 p-2 text-center border-t border-slate-100">
                  <p className="text-[8px] font-mono text-slate-400 uppercase tracking-widest">
                    ID: {tranId}
                  </p>
                </div>
              </div>

              <button
                onClick={downloadCard}
                className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-3 transition-all active:scale-95"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
                Save E-Card to Phone
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default VerifyCard;
