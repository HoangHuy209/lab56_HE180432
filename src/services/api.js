const API_URL = "http://localhost:9999";

export const getEmployees = async () => {
  const response = await fetch(`${API_URL}/employees`);

  if (!response.ok) {
    throw new Error("Cannot load employees");
  }

  return response.json();
};

export const getDepartments = async () => {
  const response = await fetch(`${API_URL}/departments`);

  if (!response.ok) {
    throw new Error("Cannot load departments");
  }

  return response.json();
};

export const getProjects = async () => {
  const response = await fetch(`${API_URL}/projects`);

  if (!response.ok) {
    throw new Error("Cannot load projects");
  }

  return response.json();
};

export const getWorkons = async () => {
  const response = await fetch(`${API_URL}/workons`);

  if (!response.ok) {
    throw new Error("Cannot load workons");
  }

  return response.json();
};

export const deleteEmployee = async (id) => {
  const response = await fetch(`${API_URL}/employees/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Cannot delete employee");
  }

  return true;
};

export const createEmployee = async (employee) => {
  const response = await fetch(`${API_URL}/employees`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(employee),
  });

  if (!response.ok) {
    throw new Error("Cannot create employee");
  }

  return response.json();
};