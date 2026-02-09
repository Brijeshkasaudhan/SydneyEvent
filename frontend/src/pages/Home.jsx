import React, { useState } from 'react';

export default function Home() {
  const [selectedEvent, setSelectedEvent] = useState(null); // Controls modal visibility
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);

  const events = [
    {
      _id: "101",
      title: "Sydney Opera House Tour",
      dateTime: "2026-02-15 10:00 AM",
      venue: "Circular Quay",
      image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=500",
      description: "Experience the world's most iconic building up close.",
      originalURL: "https://www.sydneyoperahouse.com"
    }
  ];

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    if (!consent) return alert("Please agree to the email opt-in.");

    // Logic to save to DB 
    const leadData = { 
      email, 
      consent, 
      eventRef: selectedEvent._id 
    };
    
    console.log("Saving lead to DB:", leadData);
    
    // Redirect after saving 
    window.location.href = selectedEvent.originalURL;
  };

  return (
    <div className="bg-gray-50 min-h-screen p-8">
      <h1 className="text-3xl font-bold text-center mb-10">Sydney Events</h1>
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {events.map((event) => (
          <div key={event._id} className="bg-white rounded-xl shadow-sm border p-4">
            <img src={event.image} className="w-full h-40 object-cover rounded-lg mb-4" />
            <h2 className="font-bold text-lg">{event.title} [cite: 31]</h2>
            <p className="text-blue-600 text-sm">{event.dateTime} [cite: 33]</p>
            <p className="text-gray-500 text-xs mb-3">{event.venue} [cite: 35]</p>
            <button 
              onClick={() => setSelectedEvent(event)}
              className="w-full bg-black text-white py-2 rounded-lg font-bold text-sm uppercase"
            >
              Get Tickets [cite: 38]
            </button>
          </div>
        ))}
      </div>

      {/* LEAD CAPTURE MODAL [cite: 39] */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <h2 className="text-2xl font-bold mb-2 text-gray-900">Secure Your Tickets</h2>
            <p className="text-gray-500 text-sm mb-6">Enter your details to proceed to {selectedEvent.title}.</p>
            
            <form onSubmit={handleLeadSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Email Address </label>
                <input 
                  type="email" 
                  required 
                  className="w-full border-gray-200 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="name@example.com"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="flex items-start gap-3 py-2">
                <input 
                  type="checkbox" 
                  id="consent"
                  className="mt-1 w-4 h-4 rounded border-gray-300"
                  onChange={(e) => setConsent(e.target.checked)}
                />
                <label htmlFor="consent" className="text-xs text-gray-500 leading-tight">
                  I agree to receive updates about future events in Sydney. 
                </label>
              </div>

              <div className="flex gap-3 pt-2">
                <button 
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  className="flex-1 py-3 text-gray-400 font-bold text-sm uppercase"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold text-sm uppercase hover:bg-blue-700 transition-colors"
                >
                  Confirm 
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}