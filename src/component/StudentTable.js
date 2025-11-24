export default function StudentTable({ students, setStudents, setEditIndex }) {
    const handleDelete = (index) => {
        const filtered = students.filter((_, i) => i !== index);
        setStudents(filtered);
    };

    return (
        <table className="w-full mt-6 text-center">
            <thead className="bg-gray-200">
                <tr>
                    <th className="p-2">Name</th>
                    <th className="p-2">Email</th>
                    <th className="p-2">Phone</th>
                    <th className="p-2">Dept</th>
                    <th className="p-2">Action</th>
                </tr>
            </thead>

            <tbody>
                {students.map((s, i) => (
                    <tr key={i} className="border hover:bg-gray-50">
                        <td className="p-2">{s.name}</td>
                        <td className="p-2">{s.email}</td>
                        <td className="p-2">{s.phone}</td>
                        <td className="p-2">{s.dept}</td>

                        <td className="p-2 flex gap-2 justify-center">
                            <button
                                onClick={() => setEditIndex(i)}
                                className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                            >Edit</button>

                            <button
                                onClick={() => handleDelete(i)}
                                className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                            >Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
