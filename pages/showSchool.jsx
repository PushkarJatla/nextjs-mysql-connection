import { useEffect, useState } from "react";
import axios from "axios";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    const fetchSchools = async () => {
      try {
        const res = await axios.get("/api/getSchools");
        setSchools(res.data);
      } catch (err) {
        console.error("❌ Error fetching schools:", err);
      }
    };

    fetchSchools();
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Schools List</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {schools.map((school) => (
          <div key={school.id} className="border rounded-lg shadow p-4 bg-white">
            <img
              src={school.image}
              alt={school.name}
              className="w-full h-40 object-cover rounded mb-3"
            />
            <h3 className="text-xl font-semibold">{school.name}</h3>
            <p className="text-gray-600">{school.address}, {school.city}, {school.state}</p>
            <p className="text-gray-800 mt-1">📞 {school.contact}</p>
            <p className="text-gray-800">📧 {school.email_id}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
