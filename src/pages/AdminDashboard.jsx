import { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboard = () => {
    const [applications, setApplications] = useState([]);

    const fetchApps = () => {
        // Localhost URL use kora hoyeche
        axios.get("https://bd-gov-cards-server.onrender.com/api/cards/admin/all-applications")
            .then(res => setApplications(res.data))
            .catch(err => console.log("Fetch Error:", err));
    };

    useEffect(() => { fetchApps(); }, []);

 const handleStatus = (id, newStatus) => {
    // URL-ta nishchit koro, kono extra space jate na thake
    axios.patch(`https://bd-gov-cards-server.onrender.com/api/cards/admin/update-status/${id}`, { 
        status: newStatus 
    })
    .then(res => {
        if(res.data) {
            fetchApps(); // List refresh hobe
            alert(`Application ${newStatus} successfully!`);
        }
    })
    .catch(err => {
        console.error("Full Error:", err);
        // Error message-ta arektu details-e dekhar jonno
        alert("Status update failed. Check console for details.");
    });
};
    return (
        <div className="min-h-screen bg-slate-950 p-8 text-white font-sans">
            <h1 className="text-3xl font-bold mb-8 text-green-500 uppercase tracking-tight">Admin Dashboard</h1>
            
            <div className="overflow-x-auto bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl">
                <table className="w-full text-left">
                    <thead className="bg-slate-800 text-slate-400 text-xs uppercase tracking-widest">
                        <tr>
                            <th className="p-4">Applicant</th>
                            <th className="p-4">Card Type</th>
                            <th className="p-4">Status</th>
                            <th className="p-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                        {applications.map(app => (
                            <tr key={app._id} className="hover:bg-slate-800/50 transition duration-300">
                                <td className="p-4">
                                    <p className="font-bold text-slate-200">{app.applicantName}</p>
                                    <p className="text-[10px] text-slate-500 font-mono">{app.nid}</p>
                                </td>
                                <td className="p-4 text-xs font-semibold text-slate-400 uppercase">{app.cardType}</td>
                                <td className="p-4">
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                                        app.status === 'approved' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 
                                        app.status === 'rejected' ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'
                                    }`}>
                                        {app.status}
                                    </span>
                                </td>
                                <td className="p-4 space-x-2 text-center">
                                    <button 
                                        onClick={() => handleStatus(app._id, 'approved')} 
                                        className="text-[10px] font-bold bg-green-600 px-4 py-2 rounded-lg hover:bg-green-500 transition-colors uppercase"
                                    >
                                        Approve
                                    </button>
                                    <button 
                                        onClick={() => handleStatus(app._id, 'rejected')} 
                                        className="text-[10px] font-bold bg-red-600/20 text-red-500 border border-red-500/30 px-4 py-2 rounded-lg hover:bg-red-600 hover:text-white transition-all uppercase"
                                    >
                                        Reject
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {applications.length === 0 && (
                    <p className="p-10 text-center text-slate-600 uppercase text-xs font-bold tracking-[0.2em]">No applications found in database.</p>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;