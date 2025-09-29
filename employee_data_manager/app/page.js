'use client'

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import EmployeeFormModal from "@/components/EmployeeFormModal";
import { toast } from "react-hot-toast";

export default function Home() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const fetchEmployees = async () => {
    const res = await fetch('/api/employees');
    const data = await res.json();
    setEmployees(data);
  };

  useEffect(() => { fetchEmployees(); }, []);

  const handleAdd = (data) => {
    toast.success('Employee added');
    fetchEmployees();
  };

  const handleEdit = (data) => {
    toast.success('Employee updated');
    fetchEmployees();
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure?")) return;
    await fetch(`/api/employees?id=${id}`, { method: 'DELETE' });
    toast.success("Employee deleted");
    fetchEmployees();
  };

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(search.toLowerCase()) ||
    emp.position.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-6 text-center md:text-left">Employee Management</h1>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
        <Input
          placeholder="Search by name or position"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full md:w-1/3"
        />
        <Button onClick={() => { setSelectedEmployee(null); setModalOpen(true); }}>Add Employee</Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300 min-w-[600px]">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="p-2 border">Sr No</th>
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Email</th>
              <th className="p-2 border">Position</th>
              <th className="p-2 border">Contact</th>
              <th className="p-2 border">Address</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map((emp, index) => (
              <tr key={emp.id} className={`border-t ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-blue-50`}>
                <td className="p-2 text-center">{index + 1}</td>
                <td className="p-2">{emp.name}</td>
                <td className="p-2">{emp.email}</td>
                <td className="p-2">{emp.position}</td>
                <td className="p-2">{emp.contactNo}</td>
                <td className="p-2">{emp.address}</td>
                <td className="p-2 flex flex-col md:flex-row gap-2 justify-center">
                  <Button
                    onClick={() => {
                      setSelectedEmployee(emp);
                      setModalOpen(true);
                    }}
                  >
                    Edit
                  </Button>
                  <Button variant="destructive" onClick={() => handleDelete(emp.id)}>Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <EmployeeFormModal
          employee={selectedEmployee}
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          onSubmit={selectedEmployee ? handleEdit : handleAdd}
        />
      )}
    </div>
  );
}
