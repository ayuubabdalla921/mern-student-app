import { useState } from "react";
import axios from "axios";

export default function AddStudent() {
  const [form, setForm] = useState({ name: "", email: "", course: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/students", form);
    alert("Student added!");
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-3">
      <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} className="border p-2 w-full" />
      <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} className="border p-2 w-full" />
      <input placeholder="Course" onChange={(e) => setForm({ ...form, course: e.target.value })} className="border p-2 w-full" />
      <button className="bg-blue-500 text-white px-4 py-2 rounded">Add Student</button>
    </form>
  );
}
export { AddStudent };

