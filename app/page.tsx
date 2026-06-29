"use client";
import { useState } from "react";
import { cities } from "./cities"; // Import data lokal

export default function Home() {
  const [formData, setFormData] = useState({ origin: '', destination: '', weight: 1000, courier: 'jne' });

  return (
    <div className="p-8 bg-[#0a0f1c] min-h-screen text-white">
      <h1 className="text-2xl font-bold mb-6">Sistem Estimasi Ongkir</h1>
      
      <div className="grid gap-4 max-w-md">
        <select 
          className="p-3 bg-black border rounded text-white" 
          onChange={(e) => setFormData({...formData, origin: e.target.value})}
        >
          <option value="">Pilih Kota Asal...</option>
          {cities.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
        
        {/* ... (select tujuan dan tombol sama seperti sebelumnya) */}
      </div>
    </div>
  );
}