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
      // Backend request with credentials
      // Localhost-er bodole direct loopback IP daw
      const response = await axios.post(
        "http://127.0.0.1:5000/api/cards/apply",
        applicationData,
        { withCredentials: true },
      );

      if (response.data.url) {
        window.location.replace(response.data.url);
      }
    } catch (error) {
      // Detailed error logging
      console.error(
        "Submission Error Details:",
        error.response?.data || error.message,
      );
      alert(
        "Error: " + (error.response?.data?.message || "CORS or Network Error!"),
      );
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl">
      <button
        onClick={onBack}
        className="text-slate-400 hover:text-white mb-6 flex items-center gap-2"
      >
        ← Back to selection
      </button>

      <h3 className="text-2xl font-bold mb-2 text-white">
        Applying for {card.name}
      </h3>
      <p className="text-slate-400 text-sm mb-8">
        Please provide your valid government information.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4 text-left">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">
            Full Name
          </label>
          <input
            name="name"
            type="text"
            defaultValue={user?.displayName}
            required
            className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-3"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">
            NID Number
          </label>
          <input
            name="nid"
            type="number"
            required
            className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-3"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">
            Phone Number
          </label>
          <input
            name="phone"
            type="tel"
            required
            className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-3"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl mt-4"
        >
          Confirm & Pay ৳{card.price}
        </button>
      </form>
    </div>
  );
};

export default ApplicationForm;
