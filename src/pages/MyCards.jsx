import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const MyCards = () => {
    const { user } = useContext(AuthContext);
    const [cards, setCards] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchUserCards = async () => {
            if (!user?.email) return;
            
            setLoading(true);
            setError("");
            try {
                // PREFIX: /api/cards MUST thakte hobe
                const baseURL = "https://bd-gov-cards-server.onrender.com/api/cards";
                const url = `${baseURL}/user-applications/${user.email}`;
                
                console.log("Fetching Data from:", url); 
                
                const res = await axios.get(url);
                setCards(res.data);
            } catch (err) {
                console.error("Connection Error:", err);
                setError("Failed to load cards. Please check if backend is running.");
            } finally {
                setLoading(false);
            }
        };

        fetchUserCards();
    }, [user]);

    return (
        <div className="min-h-screen bg-[#020617] p-8 text-white">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-black text-green-500 uppercase italic tracking-tighter">My Digital Vault</h1>
                <p className="text-slate-500 text-[10px] font-bold tracking-widest mb-10">User: {user?.email}</p>

                {loading ? (
                    <div className="text-center py-20 animate-pulse text-green-500 font-bold uppercase tracking-widest text-xs">Accessing Database...</div>
                ) : error ? (
                    <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-6 rounded-3xl text-sm font-medium mb-10">
                        {error}
                    </div>
                ) : cards.length > 0 ? (
                    <div className="grid gap-4">
                        {cards.map((card) => (
                            <div key={card._id} className="bg-slate-900/40 border border-slate-800/50 p-6 rounded-[2.5rem] flex justify-between items-center group hover:border-green-500/30 transition-all duration-500">
                                <div>
                                    <span className="text-[10px] text-slate-600 font-mono uppercase tracking-widest">{card.transactionId}</span>
                                    <h3 className="text-xl font-black text-white uppercase">{card.cardType}</h3>
                                    <div className="flex gap-3 mt-3">
                                        <span className={`text-[9px] px-3 py-1 rounded-full font-black uppercase ${
                                            card.status === 'approved' ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'
                                        }`}>
                                            {card.status}
                                        </span>
                                    </div>
                                </div>
                                <Link to={`/payment/success/${card.transactionId}`} className="bg-slate-800 hover:bg-green-600 text-white px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">
                                    Details
                                </Link>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-slate-900/20 rounded-[3rem] border border-dashed border-slate-800">
                        <p className="text-slate-500 font-medium">No cards found in your vault.</p>
                        <Link to="/" className="text-green-500 text-xs font-black mt-4 inline-block uppercase tracking-widest hover:underline">Apply Now</Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyCards;