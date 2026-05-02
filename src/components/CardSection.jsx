import { useState } from "react";
import ApplicationForm from "./ApplicationForm";

const CardSection = ({ searchTerm }) => { // 1. Prop hishebe searchTerm nibe
  const [selectedCard, setSelectedCard] = useState(null);

  // 2. Local searchTerm state ta ekhon dorkar nai, tai muche dilam

  const cardTypes = [
    // --- 1. AGRICULTURE & RURAL SECTOR (10) ---
    { id: 'ag_1', name: 'Farmer Subsidy Card', desc: 'Direct cash support for fertilizers.', icon: '🌾', price: 50 },
    { id: 'ag_2', name: 'Fisherman Identity Card', desc: 'Support during seasonal fishing bans.', icon: '🐟', price: 20 },
    { id: 'ag_3', name: 'Livestock Owner Card', desc: 'Vaccination and cattle feed support.', icon: '🐄', price: 100 },
    { id: 'ag_4', name: 'Seed Dealer Card', desc: 'Authorized permit for seed trading.', icon: '🌱', price: 500 },
    { id: 'ag_5', name: 'Irrigation Service Card', desc: 'Subsidized deep tube-well access.', icon: '💧', price: 200 },
    { id: 'ag_6', name: 'Poultry Farm Card', desc: 'Govt support for chicken/duck farming.', icon: '🐥', price: 150 },
    { id: 'ag_7', name: 'Jute Grower Card', desc: 'Incentives for golden fiber production.', icon: '🌿', price: 40 },
    { id: 'ag_8', name: 'Agri-Machinery Card', desc: 'Discount on tractors and harvesters.', icon: '🚜', price: 300 },
    { id: 'ag_9', name: 'Nursery License Card', desc: 'Official permit for plant nurseries.', icon: '🌳', price: 250 },
    { id: 'ag_10', name: 'Cold Storage Card', desc: 'Priority for potato and fruit storage.', icon: '❄️', price: 100 },

    // --- 2. SOCIAL WELFARE SECTOR (10) ---
    { id: 'sw_1', name: 'Family Ration Card', desc: 'Access to subsidized food (TCB).', icon: '👨‍👩‍👧‍👦', price: 100 },
    { id: 'sw_2', name: 'Senior Citizen Card', desc: 'Discounts on transport and health.', icon: '👴', price: 0 },
    { id: 'sw_3', name: 'Suborno Disability Card', desc: 'Special benefits for disabled citizens.', icon: '♿', price: 0 },
    { id: 'sw_4', name: 'Freedom Fighter Card', desc: 'Honorarium and VIP govt facilities.', icon: '🎖️', price: 0 },
    { id: 'sw_5', name: 'Widow Allowance Card', desc: 'Financial aid for widowed women.', icon: '👩‍🦳', price: 0 },
    { id: 'sw_6', name: 'Social Safety Card', desc: 'Direct cash transfer for ultra-poor.', icon: '🛡️', price: 0 },
    { id: 'sw_7', name: 'Vulnerable Group Card', desc: 'Monthly rice allocation for families.', icon: '🍚', price: 0 },
    { id: 'sw_8', name: 'Orphan Support Card', desc: 'Education and health aid for orphans.', icon: '🧒', price: 0 },
    { id: 'sw_9', name: 'Deserted Wife Card', desc: 'Support for abandoned women.', icon: '🏠', price: 0 },
    { id: 'sw_10', name: 'Tea Worker Card', desc: 'Special benefits for tea garden labor.', icon: '🍃', price: 20 },

    // --- 3. HEALTH & MEDICAL SECTOR (10) ---
    { id: 'health_1', name: 'Health Insurance Card', desc: 'Free surgery and hospital stay.', icon: '🏥', price: 200 },
    { id: 'health_2', name: 'Vaccination History Card', desc: 'Digital record of all immunizations.', icon: '💉', price: 20 },
    { id: 'health_3', name: 'Blood Donor Card', desc: 'Priority in emergency blood needs.', icon: '🩸', price: 10 },
    { id: 'health_4', name: 'Maternity Benefit Card', desc: 'Cash support for pregnant mothers.', icon: '🤰', price: 50 },
    { id: 'health_5', name: 'Diabetes Patient Card', desc: 'Discount on insulin and testing.', icon: '🍭', price: 30 },
    { id: 'health_6', name: 'Organ Donor Card', desc: 'Official voluntary donor recognition.', icon: '🫀', price: 0 },
    { id: 'health_7', name: 'Mental Health Card', desc: 'Free counseling and therapy sessions.', icon: '🧠', price: 0 },
    { id: 'health_8', name: 'Physiotherapy Card', desc: 'Govt rehab center access card.', icon: '🦴', price: 100 },
    { id: 'health_9', name: 'Pharmacy License Card', desc: 'Permit for medicine retail stores.', icon: '💊', price: 2000 },
    { id: 'health_10', name: 'Community Clinic Card', desc: 'Local primary healthcare access.', icon: '🏘️', price: 10 },

    // --- 4. TRANSPORT & NAVIGATION (10) ---
    { id: 'tr_1', name: 'Metro Rail Card', desc: 'Prepaid travel for MRT services.', icon: '🚇', price: 200 },
    { id: 'tr_2', name: 'Professional Driver Card', desc: 'Verified heavy vehicle operator ID.', icon: '🚛', price: 500 },
    { id: 'tr_3', name: 'Smart Boat Card', desc: 'Licensed river transport operator.', icon: '🛶', price: 150 },
    { id: 'tr_4', name: 'Rickshaw Puller Card', desc: 'City corp registration for pullers.', icon: '🚲', price: 20 },
    { id: 'tr_5', name: 'Bike Rider Card', desc: 'Registered commercial bike sharing.', icon: '🏍️', price: 100 },
    { id: 'tr_6', name: 'Railway Season Card', desc: 'Monthly pass for local commuters.', icon: '🚂', price: 300 },
    { id: 'tr_7', name: 'Vessel Crew Card', desc: 'Identity for launch/steamer staff.', icon: '🚢', price: 400 },
    { id: 'tr_8', name: 'Helicopter Pilot Card', desc: 'Aviation authority certified ID.', icon: '🚁', price: 5000 },
    { id: 'tr_9', name: 'Parking Permit Card', desc: 'Smart parking access in Dhaka.', icon: '🅿️', price: 1000 },
    { id: 'tr_10', name: 'Bus Conductor Card', desc: 'Certified public transport staff.', icon: '🎫', price: 50 },

    // --- 5. ENERGY & UTILITIES (10) ---
    { id: 'en_1', name: 'LPG Gas Card', desc: 'Subsidized cylinder booking ID.', icon: '🔥', price: 150 },
    { id: 'en_2', name: 'Prepaid Electric Card', desc: 'Smart meter recharging card.', icon: '⚡', price: 100 },
    { id: 'en_3', name: 'WASA Water Card', desc: 'Utility bill payment and ID.', icon: '🚰', price: 50 },
    { id: 'en_4', name: 'Solar Energy Card', desc: 'Support for home solar systems.', icon: '☀️', price: 500 },
    { id: 'en_5', name: 'Internet User Card', desc: 'Govt broadband (BTCL) user ID.', icon: '🌐', price: 300 },
    { id: 'en_6', name: 'Bio-Gas Support Card', desc: 'Subsidy for rural bio-gas plants.', icon: '♻️', price: 200 },
    { id: 'en_7', name: 'Post Office Card', desc: 'Digital savings account passbook.', icon: '📮', price: 50 },
    { id: 'en_8', name: 'Smart Dustbin Card', desc: 'Waste management service ID.', icon: '🗑️', price: 20 },
    { id: 'en_9', name: 'Palli Bidyut Card', desc: 'Rural electricity consumer ID.', icon: '💡', price: 100 },
    { id: 'en_10', name: 'Industrial Gas Card', desc: 'Gas permit for small factories.', icon: '🏭', price: 5000 },

    // --- 6. EDUCATION & CAREER (10) ---
    { id: 'ed_1', name: 'Student Stipend Card', desc: 'Direct cash for poor students.', icon: '🎓', price: 0 },
    { id: 'ed_2', name: 'Teacher Identity Card', desc: 'Recognition for govt teachers.', icon: '👩‍🏫', price: 50 },
    { id: 'ed_3', name: 'Freelancer ID Card', desc: 'Official recognition for IT pros.', icon: '💻', price: 100 },
    { id: 'ed_4', name: 'Skill Training Card', desc: 'Access to vocational training.', icon: '🛠️', price: 200 },
    { id: 'ed_5', name: 'Library Member Card', desc: 'Access to national libraries.', icon: '📚', price: 50 },
    { id: 'ed_6', name: 'Scholarship Holder Card', desc: 'Priority for higher education.', icon: '🌟', price: 0 },
    { id: 'ed_7', name: 'Researcher ID Card', desc: 'Grants for scientific research.', icon: '🔬', price: 500 },
    { id: 'ed_8', name: 'Youth Leader Card', desc: 'Youth development council ID.', icon: '🤝', price: 50 },
    { id: 'ed_9', name: 'NID Learner Card', desc: 'Temporary ID for fresh graduates.', icon: '📝', price: 0 },
    { id: 'ed_10', name: 'Exam Admit Card', desc: 'Universal entry for govt exams.', icon: '✍️', price: 100 },

    // --- 7. BUSINESS & COMMERCE (10) ---
    { id: 'biz_1', name: 'Trade License Card', desc: 'Official business operating permit.', icon: '💼', price: 2000 },
    { id: 'biz_2', name: 'VAT Registration Card', desc: 'Business Identification Number (BIN).', icon: '🧾', price: 0 },
    { id: 'biz_3', name: 'E-TIN Tax Card', desc: 'Tax Identification Number card.', icon: '💰', price: 0 },
    { id: 'biz_4', name: 'Exporter License Card', desc: 'Permission for global trading.', icon: '🚢', price: 5000 },
    { id: 'biz_5', name: 'SME Entrepreneur Card', desc: 'Low-interest loans for startups.', icon: '🚀', price: 500 },
    { id: 'biz_6', name: 'Cottage Industry Card', desc: 'Support for home-based crafts.', icon: '🏺', price: 200 },
    { id: 'biz_7', name: 'Shop Owner Card', desc: 'Verified local retail business ID.', icon: '🏪', price: 1000 },
    { id: 'biz_8', name: 'E-Commerce Merchant Card', desc: 'Certified online business ID.', icon: '🛒', price: 500 },
    { id: 'biz_9', name: 'Stock Broker Card', desc: 'Authorized trading at DSE/CSE.', icon: '📈', price: 10000 },
    { id: 'biz_10', name: 'Importer Permit Card', desc: 'Permission to bring goods to BD.', icon: '📦', price: 5000 },

    // --- 8. LAND & PROPERTY (10) ---
    { id: 'lp_1', name: 'E-Porcha Record Card', desc: 'Certified digital land record.', icon: '🏡', price: 150 },
    { id: 'lp_2', name: 'Land Tax Card', desc: 'Digital record of khajna payment.', icon: '📜', price: 50 },
    { id: 'lp_3', name: 'House Holding Card', desc: 'City corp house tax identity.', icon: '🏢', price: 200 },
    { id: 'lp_4', name: 'Flat Owner Card', desc: 'Verified apartment ownership ID.', icon: '🏙️', price: 1000 },
    { id: 'lp_5', name: 'Architect License Card', desc: 'Authorized building design permit.', icon: '📐', price: 3000 },
    { id: 'lp_6', name: 'Land Surveyor Card', desc: 'Certified land measurement pro.', icon: '📏', price: 500 },
    { id: 'lp_7', name: 'Mortgage Clear Card', desc: 'Bank clearance for properties.', icon: '🔓', price: 200 },
    { id: 'lp_8', name: 'Khatiyan Map Card', desc: 'Official digital land map.', icon: '🗺️', price: 300 },
    { id: 'lp_9', name: 'Property Agent Card', desc: 'Licensed real estate broker.', icon: '🤝', price: 1500 },
    { id: 'lp_10', name: 'Building Permit Card', desc: 'RAJUK/CDA construction permit.', icon: '🏗️', price: 5000 },

    // --- 9. TOURISM & TRAVEL (10) ---
    { id: 'tv_1', name: 'E-Passport App Card', desc: 'Biometric passport application.', icon: '🛂', price: 5750 },
    { id: 'tv_2', name: 'Hajj Pilgrim Card', desc: 'Official pilgrim tracking and ID.', icon: '🕋', price: 500 },
    { id: 'tv_3', name: 'Tour Guide Card', desc: 'Certified tourism professional.', icon: '🚩', price: 300 },
    { id: 'tv_4', name: 'Hotel License Card', desc: 'Authorized tourism stay permit.', icon: '🏨', price: 5000 },
    { id: 'tv_5', name: 'Eco-Tourism Card', desc: 'Access to protected forest zones.', icon: '🌲', price: 100 },
    { id: 'tv_6', name: 'Dual Citizen Card', desc: 'Identity for Non-Resident (NRB).', icon: '🌎', price: 10000 },
    { id: 'tv_7', name: 'Museum Pass Card', desc: 'Yearly access to all govt museums.', icon: '🏛️', price: 500 },
    { id: 'tv_8', name: 'Tourist Police Card', desc: 'Emergency support for travelers.', icon: '👮', price: 0 },
    { id: 'tv_9', name: 'Travel Agency Card', desc: 'Certified ticket and tour seller.', icon: '✈️', price: 5000 },
    { id: 'tv_10', name: 'Souvenir Vendor Card', desc: 'Authorized gift shop owner.', icon: '🎁', price: 200 },

    // --- 10. PUBLIC SAFETY & MEDIA (10) ---
    { id: 'ps_1', name: 'Journalist ID Card', desc: 'National press accreditation.', icon: '🎤', price: 100 },
    { id: 'ps_2', name: 'Private Security Card', desc: 'Certified security guard ID.', icon: '💂', price: 50 },
    { id: 'ps_3', name: 'Fire Fighter Card', desc: 'Volunteer or pro fire service ID.', icon: '👩‍🚒', price: 0 },
    { id: 'ps_4', name: 'Cyber Safety Card', desc: 'Certified digital security user.', icon: '🛡️', price: 100 },
    { id: 'ps_5', name: 'Voter ID Card', desc: 'Smart NID card application.', icon: '🗳️', price: 0 },
    { id: 'ps_6', name: 'Arms License Card', desc: 'Authorized civilian weapon permit.', icon: '🔫', price: 50000 },
    { id: 'ps_7', name: 'Disaster Relief Card', desc: 'Emergency flood/cyclone aid.', icon: '🆘', price: 0 },
    { id: 'ps_8', name: 'Press Vehicle Card', desc: 'Authorized media car permit.', icon: '🚗', price: 500 },
    { id: 'ps_9', name: 'Civil Defense Card', desc: 'Emergency volunteer service ID.', icon: '👷', price: 0 },
    { id: 'ps_10', name: 'Lawyer Identity Card', desc: 'Bar council certified advocate.', icon: '⚖️', price: 500 }
];


  // 3. Filter logic ekhon Hero theke asha searchTerm use korbe
  // Safe check (?.) jeno searchTerm undefined thakleo crash na kore
  const filteredCards = cardTypes.filter((card) =>
    card.name.toLowerCase().includes(searchTerm?.toLowerCase() || "")
  );

  if (selectedCard) {
    return <ApplicationForm card={selectedCard} onBack={() => setSelectedCard(null)} />;
  }

  return (
    <div className="mt-4 px-4">
      {/* 
          NOTE: Search Bar UI ekhane dorkar nai, 
          karon sheta ekhon Hero.jsx e ache. 
      */}

      {/* --- CARDS DISPLAY --- */}
      {filteredCards.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-700">
          {filteredCards.map((card) => (
            <div 
              key={card.id}
              onClick={() => setSelectedCard(card)}
              className="group p-8 bg-slate-900/50 border border-slate-800 rounded-3xl hover:border-green-500/50 hover:bg-slate-900 transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                 <span className="text-6xl">{card.icon}</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-green-400 transition-colors">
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
        /* --- NOT FOUND MESSAGE --- */
        <div className="text-center py-20 bg-slate-900/20 border border-dashed border-slate-800 rounded-3xl">
          <span className="text-5xl block mb-4">📭</span>
          <h3 className="text-slate-400 text-lg font-medium italic">
             No cards match "{searchTerm}"
          </h3>
        </div>
      )}
    </div>
  );
};

export default CardSection;