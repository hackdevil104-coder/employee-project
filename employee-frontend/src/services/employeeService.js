
import axios from "axios";

const API_URL = "https://employee-project-y30s.onrender.com/api/employees";

const getAllEmployees = async () => {
  const response = await axios.get(`${API_URL}/getAll`);
  return response.data;
};

const getEmployeeById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

const createEmployee = async (employeeData) => {
  try {
    const response = await axios.post(API_URL, employeeData);
    return response.data;
  } catch (error) {
    if (error.response) {
      const msg = error.response.data?.message || error.response.data;
      if (typeof msg === "string" && msg.toLowerCase().includes("email")) {
        throw new Error("Email already exists");
      }
    }
    throw new Error("Failed to add employee. Try again.");
  }
};

const updateEmployee = async (id, employeeData) => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, employeeData);
    return response.data;
  } catch (error) {
    if (error.response && typeof error.response.data === "string") {
      const msg = error.response.data;
      if (msg.toLowerCase().includes("email")) {
        throw new Error("Email already exists");
      }
      throw new Error(msg);
    }
    throw new Error("Failed to update employee. Try again.");
  }
};

const deleteEmployee = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};

export default {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};
