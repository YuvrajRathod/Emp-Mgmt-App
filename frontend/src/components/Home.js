import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Home.css';
import Allemployee from './Allemployee';
import Addemployee from './Addemployee';
import Filter from './Filter';

const sorts = {
  nameAsc: (a, b) => a.fullName.localeCompare(b.fullName),
  nameDesc: (a, b) => b.fullName.localeCompare(a.fullName),
  salaryLow: (a, b) => a.salary - b.salary,
  salaryHigh: (a, b) => b.salary - a.salary
};

export default function Home() {
  const [employees, setEmployees] = useState(null);
  const [failed, setFailed] = useState(false);
  const [term, setTerm] = useState('');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('');
  const [show, setShow] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    axios.get('/api/getAllEmployee', { signal: controller.signal }).then(({ data }) => {
      if (!Array.isArray(data)) throw new Error('Invalid employee list');
      if (!controller.signal.aborted) setEmployees(data);
    }).catch(() => {
      if (!controller.signal.aborted) setFailed(true);
    });
    return () => controller.abort();
  }, []);

  if (failed) return <p role="alert">Could not load employees. <button onClick={() => window.location.reload()}>Retry</button></p>;
  if (!employees) return <p>Loading...</p>;

  const visible = employees.filter(e => e.fullName.toLowerCase().includes(query));
  if (sorts[sort]) visible.sort(sorts[sort]);
  const average = employees.length
    ? (employees.reduce((total, e) => total + e.salary, 0) / employees.length).toFixed(2)
    : '—';

  function clearSearch() {
    setTerm('');
    setQuery('');
  }

  return (
    <div>
      <div className="navbar">
        <h1>Employee Management System</h1>
        <form onSubmit={event => { event.preventDefault(); setQuery(term.trim().toLowerCase()); }}>
          <input placeholder="Search..." value={term} onChange={event => {
            setTerm(event.target.value);
            if (!event.target.value.trim()) setQuery('');
          }} />
          <button className="search-button">Search</button>
        </form>
        <Filter value={sort} onChange={setSort} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <Addemployee onCreated={created => {
          setEmployees(list => [...list, created]);
          clearSearch();
        }} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '0 5%' }}>
        <h2><u>Employee Details</u></h2>
        {show && <h3>Average Salary is {average}</h3>}
        <button style={{ backgroundColor: '#219ebc' }} onClick={() => setShow(!show)}>
          {show ? 'Hide salary' : 'Calculate Average Salary'}
        </button>
      </div>
      {!visible.length && <p>{query ? 'No matching employees.' : 'No employees yet.'}</p>}
      <div className="employees-grid">
        {visible.map(employee => (
          <Allemployee key={employee._id} employee={employee}
            onUpdated={updated => {
              setEmployees(list => list.map(e => e._id === updated._id ? updated : e));
              if (!updated.fullName.toLowerCase().includes(query)) clearSearch();
            }}
            onDeleted={id => setEmployees(list => list.filter(e => e._id !== id))}
          />
        ))}
      </div>
    </div>
  );
}
