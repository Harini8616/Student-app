import { useState } from "react";
import StudentForm from "./component/StudentForm";
import StudentTable from "./component/StudentTable";

export default function App() {
  const [students, setStudents] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start py-10">
      <div className="w-[600px] bg-white p-6 rounded-2xl shadow-md">
        <h1 className="text-2xl font-bold text-center mb-6 text-blue-600">
          Student Registration Form
        </h1>

        <StudentForm
          students={students}
          setStudents={setStudents}
          editIndex={editIndex}
          setEditIndex={setEditIndex}
        />

        <StudentTable
          students={students}
          setStudents={setStudents}
          setEditIndex={setEditIndex}
        />
      </div>
    </div>
  );
}
