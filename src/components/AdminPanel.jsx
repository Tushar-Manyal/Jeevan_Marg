import { useState } from "react";
import { db } from "../firebase/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function AdminPanel() {
  const [title, setTitle] = useState("");

  const addBlog = async () => {
    await addDoc(collection(db, "blogs"), {
      title,
      content: "Your full HTML content here",
      author: "Admin",
      date: new Date().toISOString(),
      createdAt: serverTimestamp()
    });
    alert("Blog added!");
  };

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-4xl font-bold mb-8">Admin Panel</h1>
      <div className="bg-white p-8 rounded shadow">
        <input
          placeholder="Blog Title"
          className="w-full p-3 border mb-4"
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={addBlog} className="bg-green-600 text-white px-6 py-3 rounded">
          Add New Blog
        </button>
      </div>
    </div>
  );
}