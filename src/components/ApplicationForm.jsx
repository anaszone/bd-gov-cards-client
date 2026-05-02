import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";

const ApplicationForm = ({ card, onBack }) => {
  const { user } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const applicationData = {
      applicantName: form.name.value,
      nid: form.nid.value,
      phone: form.phone.value,
      email: user?.email,
      cardType: card.name,
      price: card.price,
    };

    try {
      // Tomar IP address "localhost" ekhane bosiye dewa holo
      const response = await axios.post(
        "http://localhost:5000/api/cards/apply",
        applicationData
      );
      
      if (response.data.url) {
        window.location.replace(response.data.url);
      }
    } catch (error) {
      console.error("Submission Error Details:", error.response || error);
      alert("Submission failed! Check if your Backend is running at localhost:5000");
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl animate-in zoom-in-95 duration-300">
      <button
        onClick={onBack}
        className="text-slate-400 hover:text-white mb-6 flex items-center gap-2"
      >
        ← Back to selection
      </button>

      <h3 className="text-2xl font-bold mb-2 text-white">Applying for {card.name}</h3>
      <p className="text-slate-400 text-sm mb-8">
        Please provide your valid government information.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4 text-left">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">
            Full Name (As per NID)
          </label>
          <input
            name="name"
            type="text"
            defaultValue={user?.displayName}
            required
            className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-3 focus:border-green-500 outline-none transition"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">
            NID Number
          </label>
          <input
            name="nid"
            type="number"
            placeholder="10 or 17 digit NID"
            required
            className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-3 focus:border-green-500 outline-none transition"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">
            Phone Number
          </label>
          <input
            name="phone"
            type="tel"
            placeholder="01XXXXXXXXX"
            required
            className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-3 focus:border-green-500 outline-none transition"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl mt-4 transition shadow-lg shadow-green-900/20"
        >
          Confirm & Pay ৳{card.price}
        </button>
      </form>
    </div>
  );
};

export default ApplicationForm;