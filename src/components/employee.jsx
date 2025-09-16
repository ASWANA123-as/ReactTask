import React, { useState } from 'react';

function Employee() {
  const [search, setSearch] = useState("");

  const employees = [
    {
      employee_id: "E001",
      name: "Alice Johnson",
      role: "Software Engineer"
    },
    {
      employee_id: "E002",
      name: "Michael Smith",
      role: "Project Manager"
    },
    {
      employee_id: "E003",
      name: "Sophia Lee",
      role: "UX Designer"
    },
    {
      employee_id: "E004",
      name: "David Brown",
      role: "Data Analyst"
    },
    {
      employee_id: "E005",
      name: "Emma Wilson",
      role: "HR Specialist"
    }
  ];

  // Filter employees based on search input
  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(search.toLowerCase()) ||
    emp.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Search by name or role"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <ul>
        {filteredEmployees.map((emp) => (
          <li key={emp.employee_id}>
            <strong>{emp.name}</strong> — {emp.role}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Employee;
