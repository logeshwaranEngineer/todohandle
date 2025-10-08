import axios from 'axios';

// For Android emulator: http://10.0.2.2:3000
// For iOS simulator: http://localhost:3000
const API_BASE = 'http://10.0.2.2:3000';

export const api = axios.create({
  baseURL: API_BASE,
  timeout: 5000
});

export const getTodos = () => api.get('/todos');
export const createTodo = (payload: { title: string; description?: string }) =>
  api.post('/todos', payload);
export const updateTodo = (id: string, payload: Partial<any>) =>
  api.put(`/todos/${id}`, payload);
export const deleteTodo = (id: string) => api.delete(`/todos/${id}`);
