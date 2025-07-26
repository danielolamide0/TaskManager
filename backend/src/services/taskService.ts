import { v4 as uuidv4 } from 'uuid';
import { database } from '../database/database';
import { Task, CreateTaskRequest, UpdateTaskRequest, UpdateTaskStatusRequest } from '../types/task';

export class TaskService {
  private db = database.getDatabase();

  // Create a new task with UUID and timestamps
  async createTask(taskData: CreateTaskRequest): Promise<Task> {
    return new Promise((resolve, reject) => {
      const now = new Date().toISOString();
      const task: Task = {
        id: uuidv4(),
        title: taskData.title,
        description: taskData.description,
        status: taskData.status,
        dueDate: taskData.dueDate,
        createdAt: now,
        updatedAt: now
      };

      const sql = `
        INSERT INTO tasks (id, title, description, status, due_date, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `;

      this.db.run(sql, [
        task.id,
        task.title,
        task.description,
        task.status,
        task.dueDate,
        task.createdAt,
        task.updatedAt
      ], function(err) {
        if (err) {
          reject(new Error(`Failed to create task: ${err.message}`));
        } else {
          resolve(task);
        }
      });
    });
  }

  // Retrieve a single task by its unique ID
  async getTaskById(id: string): Promise<Task | null> {
    return new Promise((resolve, reject) => {
      const sql = 'SELECT * FROM tasks WHERE id = ?';
      
      this.db.get(sql, [id], (err, row: any) => {
        if (err) {
          reject(new Error(`Failed to get task: ${err.message}`));
        } else if (!row) {
          resolve(null);
        } else {
          resolve({
            id: row.id,
            title: row.title,
            description: row.description,
            status: row.status,
            dueDate: row.due_date,
            createdAt: row.created_at,
            updatedAt: row.updated_at
          });
        }
      });
    });
  }

  // Get all tasks ordered by creation date (newest first)
  async getAllTasks(): Promise<Task[]> {
    return new Promise((resolve, reject) => {
      const sql = 'SELECT * FROM tasks ORDER BY created_at DESC';
      
      this.db.all(sql, [], (err, rows: any[]) => {
        if (err) {
          reject(new Error(`Failed to get tasks: ${err.message}`));
        } else {
          const tasks: Task[] = rows.map(row => ({
            id: row.id,
            title: row.title,
            description: row.description,
            status: row.status,
            dueDate: row.due_date,
            createdAt: row.created_at,
            updatedAt: row.updated_at
          }));
          resolve(tasks);
        }
      });
    });
  }

  // Update task fields dynamically based on provided data
  async updateTask(id: string, updateData: UpdateTaskRequest): Promise<Task | null> {
    return new Promise((resolve, reject) => {
      const now = new Date().toISOString();
      const updates: string[] = [];
      const values: any[] = [];

      if (updateData.title !== undefined) {
        updates.push('title = ?');
        values.push(updateData.title);
      }
      if (updateData.description !== undefined) {
        updates.push('description = ?');
        values.push(updateData.description);
      }
      if (updateData.status !== undefined) {
        updates.push('status = ?');
        values.push(updateData.status);
      }
      if (updateData.dueDate !== undefined) {
        updates.push('due_date = ?');
        values.push(updateData.dueDate);
      }

      updates.push('updated_at = ?');
      values.push(now);
      values.push(id);

      const sql = `UPDATE tasks SET ${updates.join(', ')} WHERE id = ?`;

      this.db.run(sql, values, function(err: any) {
        if (err) {
          reject(new Error(`Failed to update task: ${err.message}`));
        } else if (this.changes === 0) {
          resolve(null);
        } else {
          // Return the updated task
          taskService.getTaskById(id).then(resolve).catch(reject);
        }
      });
    });
  }

  // Convenience method to update only the task status
  async updateTaskStatus(id: string, statusData: UpdateTaskStatusRequest): Promise<Task | null> {
    return this.updateTask(id, { status: statusData.status });
  }

  // Delete a task and return whether it was actually deleted
  async deleteTask(id: string): Promise<boolean> {
    return new Promise((resolve, reject) => {
      const sql = 'DELETE FROM tasks WHERE id = ?';
      
      this.db.run(sql, [id], function(err: any) {
        if (err) {
          reject(new Error(`Failed to delete task: ${err.message}`));
        } else {
          resolve(this.changes > 0);
        }
      });
    });
  }
}

export const taskService = new TaskService(); 