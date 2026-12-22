import React, { useState } from 'react';
import axios from 'axios';
import EmployeeForm from './EmployeeForm';

export default function Allemployee({ employee, onUpdated, onDeleted }) {
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const id = employee._id;

  async function save(updatedEmp) {
    const { data } = await axios.post('/api/update/updateEmployee', { id, updatedEmp });
    if (data?._id !== id) throw new Error('Unexpected employee ID');
    onUpdated(data);
    setEditing(false);
  }

  async function remove() {
    if (!window.confirm('Delete ' + employee.fullName + '?')) return;
    setDeleting(true);
    try {
      await axios.delete('/api/del/delete/' + encodeURIComponent(id));
      onDeleted(id);
    } catch (err) {
      setError(err.response?.data?.error || 'Could not delete employee.');
      setDeleting(false);
    }
  }

  return (
    <div className="employees-detail">
      <h2>{employee.fullName}</h2>
      {editing ? <EmployeeForm employee={employee} onSave={save} onCancel={() => setEditing(false)} /> : (
        <>
          <p>age: {employee.age}</p>
          <p>salary : {employee.salary}</p>
          <p>Department: {employee.department}</p>
          {error && <p role="alert">{error}</p>}
          <button disabled={deleting} style={{ backgroundColor: '#489fb5' }}
            onClick={() => { setError(''); setEditing(true); }}>Update</button>
          <button disabled={deleting} style={{ backgroundColor: '#CA4B58' }} onClick={remove}>Delete</button>
        </>
      )}
    </div>
  );
}
