import { useState, useEffect } from "react";

export default function StudentForm({ onSave, selectedStudent, clearSelection }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (selectedStudent) {
      setName(selectedStudent.name);
      setEmail(selectedStudent.email);
    }
  }, [selectedStudent]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) return alert("Both fields required!");
    onSave({ name, email, id: selectedStudent?.id });
    setName("");
    setEmail("");
    clearSelection();
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded mb-4">
      <h2 className="text-lg font-bold mb-2">
        {selectedStudent ? "Update Student" : "Add Student"}
      </h2>
      <input
        type="text"
        placeholder="Name"
        className="border p-2 mr-2"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        placeholder="Email"
        className="border p-2 mr-2"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button type="submit" className="bg-blue-500 text-white px-3 py-1 rounded">
        {selectedStudent ? "Update" : "Add"}
      </button>
      {selectedStudent && (
        <button
          type="button"
          onClick={clearSelection}
          className="ml-2 bg-gray-500 text-white px-3 py-1 rounded"
        >
          Cancel
        </button>
      )}
    </form>
  );
}
