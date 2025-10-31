import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/students").then((res) => {
      setStudents(res.data);
    });
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Student List</h1>
      {students.map((s) => (
        <div key={s._id} className="border p-2 rounded mb-2">
          <p>{s.name}</p>
          <p>{s.email}</p>
          <p>{s.course}</p>
        </div>
      ))}
    </div>
  );
}
