import axios from 'axios';
import { Task, CreateTaskRequest, UpdateTaskRequest, UpdateTaskStatusRequest, ApiResponse } from '../types/task';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const taskApi = {
  // Create a new task
  createTask: async (taskData: CreateTaskRequest): Promise<Task> => {
    const response = await api.post<ApiResponse<Task>>('/tasks', taskData);
    return response.data.data!;
  },

  // Get all tasks
  getAllTasks: async (): Promise<Task[]> => {
    const response = await api.get<ApiResponse<Task[]>>('/tasks');
    return response.data.data!;
  },

  // Get a task by ID
  getTaskById: async (id: string): Promise<Task> => {
    const response = await api.get<ApiResponse<Task>>(`/tasks/${id}`);
    return response.data.data!;
  },

  // Update a task
  updateTask: async (id: string, taskData: UpdateTaskRequest): Promise<Task> => {
    const response = await api.put<ApiResponse<Task>>(`/tasks/${id}`, taskData);
    return response.data.data!;
  },

  // Update task status
  updateTaskStatus: async (id: string, statusData: UpdateTaskStatusRequest): Promise<Task> => {
    const response = await api.patch<ApiResponse<Task>>(`/tasks/${id}/status`, statusData);
    return response.data.data!;
  },

  // Delete a task
  deleteTask: async (id: string): Promise<void> => {
    await api.delete<ApiResponse<null>>(`/tasks/${id}`);
  },
};

export default api; 