function DepartmentFilter({
  departments,
  selectedDepartments,
  onDepartmentChange,
}) {
  return (
    <div className="department-filter">
      <h3>Departments</h3>

      {departments.map((department) => (
        <label className="department-option" key={department.id}>
          <input
            type="checkbox"
            value={department.id}
            checked={selectedDepartments.includes(
              String(department.id)
            )}
            onChange={() =>
              onDepartmentChange(String(department.id))
            }
          />

          <span>{department.depName}</span>
        </label>
      ))}
    </div>
  );
}

export default DepartmentFilter;