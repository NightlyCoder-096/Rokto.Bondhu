"use client";
import { useState, useEffect } from "react";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
const DIVISIONS = ["Dhaka", "Chattogram", "Rangpur", "Rajshahi", "Khulna", "Barishal", "Sylhet", "Mymensingh"];

const API = "https://rokto-bondhu-t86b.onrender.com/api/donors";

export default function Home() {
  const [donors, setDonors] = useState([]);
  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [form, setForm] = useState({ fullName: "", phone: "", bloodGroup: "", division: "", district: "" });
  const [msg, setMsg] = useState(null);

  const fetchDonors = async () => {
    const params = new URLSearchParams();
    if (bloodGroup) params.set("bloodGroup", bloodGroup);
    if (district) params.set("district", district);
    const res = await fetch(`${API}?${params.toString()}`);
    const data = await res.json();
    setDonors(Array.isArray(data) ? data : []);
  };

  useEffect(() => { fetchDonors(); }, []);

  const register = async (e) => {
    e.preventDefault();
    setMsg(null);
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Registration failed");
      setMsg({ type: "success", text: "Registered successfully!" });
      setForm({ fullName: "", phone: "", bloodGroup: "", division: "", district: "" });
      fetchDonors();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-red-600 text-white py-6 px-4 text-center">
        <h1 className="text-3xl font-bold">Rokto.Bondhu</h1>
        <p className="text-sm mt-1">Nationwide Blood Donor Directory — Bangladesh</p>
      </header>

      <section className="max-w-5xl mx-auto p-4">
        <div className="bg-white rounded shadow p-4 mb-6 flex flex-col sm:flex-row gap-3">
          <select value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} className="border rounded px-3 py-2 flex-1">
            <option value="">All Blood Groups</option>
            {BLOOD_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
          <input value={district} onChange={(e) => setDistrict(e.target.value)} placeholder="District" className="border rounded px-3 py-2 flex-1" />
          <button onClick={fetchDonors} className="bg-red-600 text-white px-4 py-2 rounded">Search</button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {donors.map((d) => (
            <div key={d.id} className="bg-white rounded shadow p-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold">{d.fullName}</h3>
                <span className="bg-red-100 text-red-700 px-2 py-1 rounded text-sm font-bold">{d.bloodGroup}</span>
              </div>
              <p className="text-sm text-gray-600">{d.district}, {d.division}</p>
              <a href={`tel:${d.phone}`} className="mt-3 inline-block bg-green-600 text-white px-3 py-1 rounded text-sm">Click to Call</a>
            </div>
          ))}
        </div>

        <div className="bg-white rounded shadow p-4">
          <h2 className="text-xl font-bold mb-3">Register as Donor</h2>
          {msg && <p className={`mb-3 text-sm ${msg.type === "success" ? "text-green-600" : "text-red-600"}`}>{msg.text}</p>}
          <form onSubmit={register} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input required placeholder="Full Name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="border rounded px-3 py-2" />
            <input required placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="border rounded px-3 py-2" />
            <select required value={form.bloodGroup} onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })} className="border rounded px-3 py-2">
              <option value="">Blood Group</option>
              {BLOOD_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
            <select required value={form.division} onChange={(e) => setForm({ ...form, division: e.target.value })} className="border rounded px-3 py-2">
              <option value="">Division</option>
              {DIVISIONS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            <input required placeholder="District" value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} className="border rounded px-3 py-2 sm:col-span-2" />
            <button type="submit" className="bg-red-600 text-white px-4 py-2 rounded sm:col-span-2">Register</button>
          </form>
        </div>
      </section>
    </main>
  );
}
