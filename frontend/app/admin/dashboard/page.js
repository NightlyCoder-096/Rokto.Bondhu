"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  const [donors, setDonors] = useState([]);

  const load = async () => {
    const token = localStorage.getItem("adminToken");
    if (!token) { router.push("/admin/login"); return; }
    const res = await fetch("https://rokto-bondhu-t86b.onrender.com/api/donors", { headers: { Authorization: `Bearer ${token}` } });
    const data = await res.json();
    setDonors(Array.isArray(data) ? data : []);
  };

  useEffect(() => { load(); }, []);

  const del = async (id) => {
    if (!confirm("Delete this donor?")) return;
    const token = localStorage.getItem("adminToken");
    await fetch(`https://rokto-bondhu-t86b.onrender.com/api/donors/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
    load();
  };

  return (
    <main className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
        <div className="bg-white rounded shadow overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 text-left">Name</th>
                <th className="p-2 text-left">Phone</th>
                <th className="p-2 text-left">Blood</th>
                <th className="p-2 text-left">District</th>
                <th className="p-2"></th>
              </tr>
            </thead>
            <tbody>
              {donors.map((d) => (
                <tr key={d.id} className="border-t">
                  <td className="p-2">{d.fullName}</td>
                  <td className="p-2">{d.phone}</td>
                  <td className="p-2">{d.bloodGroup}</td>
                  <td className="p-2">{d.district}</td>
                  <td className="p-2"><button onClick={() => del(d.id)} className="text-red-600">Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
