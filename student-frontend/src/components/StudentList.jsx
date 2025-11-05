export default function StudentList({ students, onDelete, onEdit }) {
  return (
    <div>
      <h2 className="text-lg font-bold mb-2">Students List</h2>
      <ul>
        {students.map((student) => (
          <li key={student.id} className="flex justify-between items-center border p-2 mb-2">
            <span>
              {student.name} ({student.email})
            </span>
            <div>
              <button
                onClick={() => onEdit(student)}
                className="bg-yellow-500 text-white px-3 py-1 mr-2 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(student.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
