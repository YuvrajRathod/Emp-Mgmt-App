import React from 'react';

export default function Filter({ value, onChange }) {
  return (
    <div>
      <label htmlFor="selectedOption" className='select-label'>Filter by: </label>
      <select
        id="selectedOption"
        className='options'
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Select</option>
        <option value="nameAsc">Name Asc</option>
        <option value="nameDesc">Name Desc</option>
        <option value="salaryLow">Salary Low</option>
        <option value="salaryHigh">Salary High</option>
      </select>
    </div>
  );
}