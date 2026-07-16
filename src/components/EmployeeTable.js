function EmployeeTable({
  employees,
  departments,
  projects,
  workons,
  onDelete,
}) {
  const formatSalary = (salary) => {
    return Number(salary).toLocaleString("vi-VN") + " VND";
  };

  const getDepartmentName = (depId) => {
    const department = departments.find(
      (item) => String(item.id) === String(depId)
    );

    return department ? department.depName : "Unknown";
  };

  const getEmployeeProjects = (employeeId) => {
    const employeeWorkons = workons.filter(
      (workon) =>
        String(workon.empId) === String(employeeId)
    );

    if (employeeWorkons.length === 0) {
      return "Has not participated";
    }

    return employeeWorkons
      .map((workon) => {
        const project = projects.find(
          (item) =>
            String(item.id) === String(workon.proId)
        );

        if (!project) {
          return null;
        }

        return `${project.proName} (${workon.workHours} hours)`;
      })
      .filter(Boolean)
      .join("; ");
  };

  return (
    <div className="table-wrapper">
      <table className="employee-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Full Name</th>
            <th>Salary</th>
            <th>Gender</th>
            <th>Department</th>
            <th>Dependents</th>
            <th>Participating Projects (Total Hours)</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees.length > 0 ? (
            employees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.id}</td>

                <td>
                  {employee.empName?.lastName}{" "}
                  {employee.empName?.firstName}
                </td>

                <td>{formatSalary(employee.empSalary)}</td>

                <td>{employee.empGender}</td>

                <td>
                  {getDepartmentName(employee.depId)}
                </td>

                <td>
                  {employee.dependents?.length || 0}
                </td>

                <td>
                  {getEmployeeProjects(employee.id)}
                </td>

                <td>
                  <button
                    type="button"
                    className="delete-button"
                    onClick={() => onDelete(employee.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" className="no-data">
                No employees found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeTable;