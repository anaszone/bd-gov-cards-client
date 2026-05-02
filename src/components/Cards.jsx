import { useState, useEffect } from "react";
import ApplicationForm from "./ApplicationForm";

const CardSection = ({ searchTerm }) => {
  const [selectedCard, setSelectedCard] = useState(null);
  const [cardTypes, setCardTypes] = useState([]); // Empty array initially
  const [loading, setLoading] = useState(true);

  // JSON file theke data fetch kora
  useEffect(() => {
    fetch("/cards.json") // Public folder theke fetch korbe
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load cards data");
        return res.json();
      })
      .then((data) => {
        setCardTypes(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading cards:", err);
        setLoading(false);
      });
  }, []);

  // Filter logic: Prop theke asha searchTerm use hobe
  const filteredCards = cardTypes.filter((card) =>
    card.name.toLowerCase().includes(searchTerm?.toLowerCase() || "")
  );

  // Loading State UI
  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="ml-4 text-slate-400 font-medium">Fetching 150+ Digital Cards...</p>
      </div>
    );
  }

  // Application Form View
  if (selectedCard) {
    return <ApplicationForm card={selectedCard} onBack={() => setSelectedCard(null)} />;
  }

  return (
    <div className="mt-12">
      {filteredCards.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-5 duration-700">
          {filteredCards.map((card) => (
            <div 
              key={card.id}
              onClick={() => setSelectedCard(card)}
              className="group p-8 bg-slate-900/50 border border-slate-800 rounded-3xl hover:border-green-500/50 hover:bg-slate-900 transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between"
            >
              {/* Background Icon Watermark */}
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                 <span className="text-6xl">{card.icon}</span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-green-400 transition-colors leading-tight">
                    {card.name}
                </h3>
                <p className="text-slate-400 mt-2 text-sm leading-relaxed">{card.desc}</p>
              </div>

              <div className="mt-8 flex justify-between items-center">
                <span className="text-green-400 font-black text-lg">৳ {card.price}</span>
                <button className="text-[10px] font-bold uppercase tracking-widest bg-green-500/10 text-green-400 px-4 py-2 rounded-xl border border-green-500/20 group-hover:bg-green-500 group-hover:text-white transition-all">
                   Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* --- No Result UI --- */
        <div className="text-center py-24 bg-slate-900/20 border border-dashed border-slate-800 rounded-[3rem] animate-in fade-in">
          <span className="text-6xl block mb-6">📭</span>
          <h3 className="text-white text-xl font-bold mb-2">No Cards Found</h3>
          <p className="text-slate-500 italic max-w-xs mx-auto">
             We couldn't find any card matching "{searchTerm}". Try searching by sector like 'Agriculture' or 'ICT'.
          </p>
        </div>
      )}
    </div>
  );
};

export default CardSection;