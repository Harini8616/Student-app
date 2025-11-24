import { useState, useEffect } from "react";

export default function StudentForm({ students, setStudents, editIndex, setEditIndex }) {
    const [form, setForm] = useState({ name: "", email: "", phone: "", dept: "" });

    useEffect(() => {
        if (editIndex !== null) {
            setForm(students[editIndex]);
        }
    }, [editIndex]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editIndex !== null) {
            const updated = [...students];
            updated[editIndex] = form;
            setStudents(updated);
            setEditIndex(null);
        } else {
            setStudents([...students, form]);
        }

        setForm({ name: "", email: "", phone: "", dept: "" });
    };

    return (
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-3">
            <input name="name" placeholder="Name" value={form.name}
                onChange={handleChange} className="border p-2 rounded" />

            <input name="email" placeholder="Email" value={form.email}
                onChange={handleChange} className="border p-2 rounded" />

            <input name="phone" placeholder="Phone" value={form.phone}
                onChange={handleChange} className="border p-2 rounded" />

            <input name="dept" placeholder="Department" value={form.dept}
                onChange={handleChange} className="border p-2 rounded" />

            <button className="col-span-2 bg-blue-600 text-white py-2 rounded mt-2 hover:bg-blue-700">
                {editIndex !== null ? "Update Student" : "Add Student"}
            </button>
        </form>
    );
}
