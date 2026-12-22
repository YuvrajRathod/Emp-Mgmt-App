import React, { useState } from 'react';
import axios from 'axios';
import EmployeeForm from './EmployeeForm';

export default function Addemployee({ onCreated }) {
  const [open, setOpen] = useState(false);
  async function save(newEmp) {
    const { data } = await axios.post('/api/add/addNewEmployee', { newEmp });
    if (!data?._id) throw new Error('Missing employee ID');
    onCreated(data);
    setOpen(false);
  }
  return open
    ? <EmployeeForm onSave={save} onCancel={() => setOpen(false)} />
    : <button onClick={() => setOpen(true)}>Add New Employee</button>;
}
