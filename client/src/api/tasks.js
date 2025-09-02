import axios from 'axios';

const API_URL = 'http://localhost:8000';
const endpoint = `${API_URL}/api/tasks/`;

export const getTask = async (id) => await axios.get(`${endpoint}/${id}`);

export const getTasks = async () => await axios.get(endpoint);

export const createTask = async (new_task) =>
  await axios.post(endpoint, new_task);

export const updateTask = (id, task) => axios.put(`${endpoint}/${id}`, task);

export const deleteTask = async (id) => await axios.delete(`${endpoint}/${id}`);
