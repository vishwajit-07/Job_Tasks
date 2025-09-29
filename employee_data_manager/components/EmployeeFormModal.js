'use client'

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function EmployeeFormModal({ employee, isOpen, onClose, onSubmit }) {
  const [formData, setFormData] = useState({ name: '', email: '', position: '', contactNo: '', address: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (employee) setFormData(employee);
    else setFormData({ name: '', email: '', position: '', contactNo: '', address: '' });
    setErrors({});
  }, [employee, isOpen]);

  const validateField = (field, value) => {
    switch (field) {
      case 'name': return value.trim() === '' ? 'Name is required' : '';
      case 'email':
        if (!value) return 'Email is required';
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Invalid email format';
      case 'position': return value.trim() === '' ? 'Position is required' : '';
      case 'contactNo':
        if (!value) return 'Contact number is required';
        return /^\d{10}$/.test(value) ? '' : 'Contact number must be exactly 10 digits';

      case 'address': return value.trim() === '' ? 'Address is required' : '';
      default: return '';
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: validateField(field, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    Object.keys(formData).forEach(field => {
      const error = validateField(field, formData[field]);
      if (error) newErrors[field] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const res = await fetch('/api/employees', {
        method: employee ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(employee ? { ...formData, id: employee.id } : formData),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.errors) {
          setErrors(data.errors);
        } else if (data.error) {
          alert(data.error);
        }
        return;
      }

      onSubmit(data);
      onClose(); // close modal
    } catch (err) {
      console.error(err);
    }
  };

  const renderError = (field) => errors[field] && <p className="text-red-600 text-sm mt-1">{errors[field]}</p>;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg bg-gray-50 border border-gray-300 rounded-lg p-6">
        <DialogHeader>
          <DialogTitle className="text-blue-700">{employee ? "Edit Employee" : "Add Employee"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-4">
          {['name', 'email', 'position', 'contactNo', 'address'].map((field) => (
            <div key={field}>
              <Input
                placeholder={field === 'contactNo' ? 'Contact No' : field.charAt(0).toUpperCase() + field.slice(1)}
                value={formData[field]}
                onChange={e => handleChange(field, e.target.value)}
                className={`bg-white border ${errors[field] ? 'border-red-500' : 'border-gray-300'}`}
              />
              {renderError(field)}
            </div>
          ))}

          <div className="flex justify-end gap-2 mt-2 flex-wrap">
            <Button variant="outline" type="button" onClick={onClose}>Cancel</Button>
            <Button type="submit">{employee ? "Update" : "Add"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
