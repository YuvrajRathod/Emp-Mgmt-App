import React, { useId, useState } from 'react';

export default function EmployeeForm({ employee, onSave, onCancel }) {
  const prefix = useId();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  async function submit(event) {
    event.preventDefault();
    if (pending) return;
    const form = new FormData(event.currentTarget);
    const values = {
      fullName: form.get('fullName').trim(),
      age: Number(form.get('age')),
      salary: Number(form.get('salary')),
      department: form.get('department').trim()
    };
    if (!values.fullName || !values.department) {
      setError('Enter a name and department.');
      return;
    }
    setPending(true);
    try {
      await onSave(values);
    } catch (err) {
      setError(err.response?.data?.error || 'Could not save employee. Please try again.');
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className={employee ? '' : 'formcss'}>
      {Object.entries({ fullName: 'Full Name', age: 'Age', salary: 'Salary', department: 'Department' })
        .map(([name, label]) => (
          <div className="form-div" key={name}>
            <label htmlFor={prefix + name}>{label}:</label>
            <input id={prefix + name} name={name} required defaultValue={employee?.[name] ?? ''}
              type={name === 'age' || name === 'salary' ? 'number' : 'text'}
              min={name === 'age' ? 1 : 0} step={name === 'salary' ? '0.01' : 1} />
          </div>
        ))}
      {error && <p role="alert">{error}</p>}
      <button disabled={pending} type="submit">{employee ? 'Update' : 'Add'} Employee</button>
      <button disabled={pending} type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
}
