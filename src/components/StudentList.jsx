import { useState } from "react";

function StudentListPage() {
  const [students, setStudents] = useState([
    { name: "Femi Richards", email: "femrich@gmail.com", age: 20 },
    { name: "Jordan Obi", email: "jo@gmail.com", age: 22 },
    { name: "Musa Abubakar", email: "MusaBubakarb@gmail.com", age: 19 },
  ]);

  const [formData, setFormData] = useState({ name: "", email: "", age: "" });
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editIndex !== null) {
      const updated = [...students];
      updated[editIndex] = formData;
      setStudents(updated);
      setEditIndex(null);
    } else {
      setStudents([...students, formData]);
    }
    setFormData({ name: "", email: "", age: "" });
  };

  const handleEdit = (index) => {
    setFormData(students[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    setStudents(students.filter((_, i) => i !== index));
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5 mx-auto text-center">
        📚 Student List
      </h1>

      <form
        onSubmit={handleSubmit}
        className="flex align-center justify-center  mx-auto gap-3 mb-6"
      >
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          className="p-2 bg-blue-100 rounded"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="p-2 bg-blue-100 rounded"
          required
        />
        <input
          type="number"
          name="age"
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
          className="p-2 bg-blue-100 rounded"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </form>

      {students.length === 0 ? (
        <p>No students yet. Add some above.</p>
      ) : (
        <section className="w-full">
          {students.map((student, i) => (
            <div
              key={i}
              className="bg-blue-200 flex justify-between p-4 mb-2 rounded"
            >
              <p className=" p-2">
                <span className="font-semibold">Name:</span> {student.name}
              </p>
              <p className=" p-2">
                <span className="font-semibold">Email:</span> {student.email}
              </p>
              <p className=" p-2">
                <span className="font-semibold">Age:</span> {student.age}
              </p>
              <p className=" p-2 flex gap-2 justify-center ">
                <button
                  onClick={() => handleEdit(i)}
                  className="bg-blue-400 px-3 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(i)}
                  className="bg-blue-700 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </p>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

export default StudentListPage;
