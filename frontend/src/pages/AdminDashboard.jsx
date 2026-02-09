import React, { useState } from 'react';

export default function AdminDashboard() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Main Table Section */}
      <div className="flex-1 flex flex-col p-8 overflow-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Event Management</h1>
          <div className="flex gap-3">
            <input type="text" placeholder="Search events..." className="px-4 py-2 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500" />
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium">Search</button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                <th className="px-6 py-4">Title</th>
                <th className="px-6 py-4">Venue</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr onClick={() => setSelectedEvent({title: "Opera House", desc: "Full detail here."})} className="hover:bg-blue-50 cursor-pointer transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">Opera House Tour</td>
                <td className="px-6 py-4 text-sm text-gray-500">Circular Quay</td>
                <td className="px-6 py-4">
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded-md text-[10px] font-bold uppercase">New</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Preview Panel Section */}
      {selectedEvent && (
        <div className="w-96 bg-white border-l border-gray-200 p-8 shadow-2xl animate-in slide-in-from-right duration-300">
          <button onClick={() => setSelectedEvent(null)} className="text-gray-400 hover:text-black mb-6">Close ×</button>
          <div className="aspect-video bg-gray-100 rounded-lg mb-6"></div>
          <h2 className="text-2xl font-bold mb-4">{selectedEvent.title}</h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-6">{selectedEvent.desc}</p>
          <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700">
            Import to Platform
          </button>
        </div>
      )}
    </div>
  );
}