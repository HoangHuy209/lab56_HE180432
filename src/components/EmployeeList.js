import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import DepartmentFilter from "./DepartmentFilter";
import EmployeeTable from "./EmployeeTable";

import {
  deleteEmployee,
  getDepartments,
  getEmployees,
  getProjects,
  getWorkons,
} from "../services/api";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [workons, setWorkons] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartments, setSelectedDepartments] =
    useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError("");

        const [
          employeeData,
          departmentData,
          projectData,
          workonData,
        ] = await Promise.all([
          getEmployees(),
          getDepartments(),
          getProjects(),
          getWorkons(),
        ]);

        setEmployees(employeeData);
        setDepartments(departmentData);
        setProjects(projectData);
        setWorkons(workonData);
      } catch (err) {
        setError("Cannot load employee data.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleDepartmentChange = (departmentId) => {
    setSelectedDepartments((currentDepartments) => {
      if (currentDepartments.includes(departmentId)) {
        return currentDepartments.filter(
          (id) => id !== departmentId
        );
      }

      return [...currentDepartments, departmentId];
    });
  };

  const handleDelete = async (employeeId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteEmployee(employeeId);

      setEmployees((currentEmployees) =>
        currentEmployees.filter(
          (employee) =>
            String(employee.id) !== String(employeeId)
        )
      );

      setWorkons((currentWorkons) =>
        currentWorkons.filter(
          (workon) =>
            String(workon.empId) !== String(employeeId)
        )
      );
    } catch (err) {
      window.alert("Delete employee failed.");
    }
  };

  const filteredEmployees = useMemo(() => {
    const keyword = searchTerm.trim().toLowerCase();

    return [...employees]
      .filter((employee) => {
        const firstName =
          employee.empName?.firstName?.toLowerCase() || "";

        const lastName =
          employee.empName?.lastName?.toLowerCase() || "";

        const matchesSearch =
          firstName.includes(keyword) ||
          lastName.includes(keyword);

        const matchesDepartment =
          selectedDepartments.length === 0 ||
          selectedDepartments.includes(
            String(employee.depId)
          );

        return matchesSearch && matchesDepartment;
      })
      .sort(
        (employeeA, employeeB) =>
          Number(employeeB.empSalary) -
          Number(employeeA.empSalary)
      );
  }, [
    employees,
    searchTerm,
    selectedDepartments,
  ]);

  if (loading) {
    return (
      <div className="message">
        Loading information...
      </div>
    );
  }

  if (error) {
    return <div className="message error">{error}</div>;
  }

  return (
    <div className="page-container">
      <h1>EMPLOYEE MANAGEMENT SYSTEM</h1>

      <div className="toolbar">
        <input
          type="text"
          className="search-input"
          placeholder="Search by first name or last name..."
          value={searchTerm}
          onChange={(event) =>
            setSearchTerm(event.target.value)
          }
        />

        <Link
          to="/employee/create"
          className="create-button"
        >
          Create Employee
        </Link>
      </div>

      <div className="main-content">
        <DepartmentFilter
          departments={departments}
          selectedDepartments={selectedDepartments}
          onDepartmentChange={
            handleDepartmentChange
          }
        />

        <EmployeeTable
          employees={filteredEmployees}
          departments={departments}
          projects={projects}
          workons={workons}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}

export default EmployeeList;