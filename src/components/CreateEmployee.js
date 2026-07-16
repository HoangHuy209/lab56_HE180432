import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  createEmployee,
  getDepartments,
} from "../services/api";

const initialForm = {
  lastName: "",
  firstName: "",
  empSalary: "",
  empGender: "Male",
  empBirthdate: "",
  depId: "",
};

function CreateEmployee() {
  const navigate = useNavigate();

  const [formData, setFormData] =
    useState(initialForm);

  const [departments, setDepartments] =
    useState([]);

  const [errors, setErrors] = useState({});
  const [loading, setLoading] =
    useState(false);

  useEffect(() => {
    const loadDepartments = async () => {
      try {
        const data = await getDepartments();
        setDepartments(data);
      } catch (error) {
        window.alert("Cannot load departments.");
      }
    };

    loadDepartments();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));

    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.lastName.trim()) {
      newErrors.lastName =
        "Last Name is required.";
    }

    if (!formData.firstName.trim()) {
      newErrors.firstName =
        "First Name is required.";
    }

    if (formData.empSalary === "") {
      newErrors.empSalary =
        "Salary is required.";
    } else if (
      Number.isNaN(Number(formData.empSalary)) ||
      Number(formData.empSalary) <= 0
    ) {
      newErrors.empSalary =
        "Salary must be a positive number greater than 0.";
    }

    if (!formData.depId) {
      newErrors.depId =
        "Please select a department.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    const newEmployee = {
      empName: {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
      },
      empSalary: Number(formData.empSalary),
      empGender: formData.empGender,
      empBirthdate: formData.empBirthdate,
      depId: Number(formData.depId),
      supervisorId: null,
      dependents: [],
    };

    try {
      setLoading(true);

      await createEmployee(newEmployee);

      window.alert("Create employee successfully.");

      navigate("/");
    } catch (error) {
      window.alert("Create employee failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/");
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <h1>Create New Employee</h1>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="lastName">
              Last Name
            </label>

            <input
              id="lastName"
              name="lastName"
              type="text"
              value={formData.lastName}
              onChange={handleChange}
            />

            {errors.lastName && (
              <p className="field-error">
                {errors.lastName}
              </p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="firstName">
              First Name
            </label>

            <input
              id="firstName"
              name="firstName"
              type="text"
              value={formData.firstName}
              onChange={handleChange}
            />

            {errors.firstName && (
              <p className="field-error">
                {errors.firstName}
              </p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="empSalary">
              Salary
            </label>

            <input
              id="empSalary"
              name="empSalary"
              type="number"
              min="1"
              value={formData.empSalary}
              onChange={handleChange}
            />

            {errors.empSalary && (
              <p className="field-error">
                {errors.empSalary}
              </p>
            )}
          </div>

          <div className="form-group">
            <label>Gender</label>

            <div className="radio-group">
              <label>
                <input
                  type="radio"
                  name="empGender"
                  value="Male"
                  checked={
                    formData.empGender === "Male"
                  }
                  onChange={handleChange}
                />
                Male
              </label>

              <label>
                <input
                  type="radio"
                  name="empGender"
                  value="Female"
                  checked={
                    formData.empGender === "Female"
                  }
                  onChange={handleChange}
                />
                Female
              </label>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="empBirthdate">
              Birthdate
            </label>

            <input
              id="empBirthdate"
              name="empBirthdate"
              type="date"
              value={formData.empBirthdate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="depId">
              Department
            </label>

            <select
              id="depId"
              name="depId"
              value={formData.depId}
              onChange={handleChange}
            >
              <option value="">
                Select Department
              </option>

              {departments.map((department) => (
                <option
                  key={department.id}
                  value={department.id}
                >
                  {department.depName}
                </option>
              ))}
            </select>

            {errors.depId && (
              <p className="field-error">
                {errors.depId}
              </p>
            )}
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="save-button"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save"}
            </button>

            <button
              type="button"
              className="cancel-button"
              onClick={handleCancel}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateEmployee;