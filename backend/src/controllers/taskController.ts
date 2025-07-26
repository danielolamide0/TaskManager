import { Request, Response } from 'express';
import { taskService } from '../services/taskService';
import { ApiResponse, Task } from '../types/task';

export class TaskController {
  async createTask(req: Request, res: Response): Promise<void> {
    try {
      const task = await taskService.createTask(req.body);
      const response: ApiResponse<Task> = {
        success: true,
        data: task,
        message: 'Task created successfully'
      };
      res.status(201).json(response);
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to create task'
      };
      res.status(500).json(response);
    }
  }

  async getTaskById(req: Request, res: Response): Promise<void> {
    try {
      const task = await taskService.getTaskById(req.params.id);
      
      if (!task) {
        const response: ApiResponse<null> = {
          success: false,
          error: 'Task not found'
        };
        res.status(404).json(response);
        return;
      }

      const response: ApiResponse<Task> = {
        success: true,
        data: task
      };
      res.status(200).json(response);
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to get task'
      };
      res.status(500).json(response);
    }
  }

  async getAllTasks(req: Request, res: Response): Promise<void> {
    try {
      const tasks = await taskService.getAllTasks();
      const response: ApiResponse<Task[]> = {
        success: true,
        data: tasks
      };
      res.status(200).json(response);
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to get tasks'
      };
      res.status(500).json(response);
    }
  }

  async updateTask(req: Request, res: Response): Promise<void> {
    try {
      const task = await taskService.updateTask(req.params.id, req.body);
      
      if (!task) {
        const response: ApiResponse<null> = {
          success: false,
          error: 'Task not found'
        };
        res.status(404).json(response);
        return;
      }

      const response: ApiResponse<Task> = {
        success: true,
        data: task,
        message: 'Task updated successfully'
      };
      res.status(200).json(response);
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to update task'
      };
      res.status(500).json(response);
    }
  }

  async updateTaskStatus(req: Request, res: Response): Promise<void> {
    try {
      const task = await taskService.updateTaskStatus(req.params.id, req.body);
      
      if (!task) {
        const response: ApiResponse<null> = {
          success: false,
          error: 'Task not found'
        };
        res.status(404).json(response);
        return;
      }

      const response: ApiResponse<Task> = {
        success: true,
        data: task,
        message: 'Task status updated successfully'
      };
      res.status(200).json(response);
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to update task status'
      };
      res.status(500).json(response);
    }
  }

  async deleteTask(req: Request, res: Response): Promise<void> {
    try {
      const deleted = await taskService.deleteTask(req.params.id);
      
      if (!deleted) {
        const response: ApiResponse<null> = {
          success: false,
          error: 'Task not found'
        };
        res.status(404).json(response);
        return;
      }

      const response: ApiResponse<null> = {
        success: true,
        message: 'Task deleted successfully'
      };
      res.status(200).json(response);
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to delete task'
      };
      res.status(500).json(response);
    }
  }
}

export const taskController = new TaskController(); 