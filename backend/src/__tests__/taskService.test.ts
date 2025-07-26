import { TaskService } from '../services/taskService';
import { TaskStatus } from '../types/task';
import { database } from '../database/database';

describe('TaskService', () => {
  let taskService: TaskService;
  let testTaskId: string;

  beforeAll(async () => {
    taskService = new TaskService();
    await database.waitForInitialization();
  });

  afterAll(async () => {
    await new Promise(resolve => setTimeout(resolve, 100));
    database.close();
  });

  beforeEach(async () => {
    // Clear the database before each test
    const db = database.getDatabase();
    await new Promise<void>((resolve, reject) => {
      db.run('DELETE FROM tasks', (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
    
    // Wait a bit for database to be ready
    await new Promise(resolve => setTimeout(resolve, 100));
  });

  describe('createTask', () => {
    it('should create a new task successfully', async () => {
      const taskData = {
        title: 'Test Task',
        description: 'Test Description',
        status: TaskStatus.PENDING,
        dueDate: new Date().toISOString()
      };

      const result = await taskService.createTask(taskData);

      expect(result).toBeDefined();
      expect(result.id).toBeDefined();
      expect(result.title).toBe(taskData.title);
      expect(result.description).toBe(taskData.description);
      expect(result.status).toBe(taskData.status);
      expect(result.dueDate).toBe(taskData.dueDate);
      expect(result.createdAt).toBeDefined();
      expect(result.updatedAt).toBeDefined();

      testTaskId = result.id;
    });

    it('should create a task without description', async () => {
      const taskData = {
        title: 'Test Task No Description',
        status: TaskStatus.IN_PROGRESS,
        dueDate: new Date().toISOString()
      };

      const result = await taskService.createTask(taskData);

      expect(result).toBeDefined();
      expect(result.title).toBe(taskData.title);
      expect(result.description).toBeUndefined();
      expect(result.status).toBe(taskData.status);
    });
  });

  describe('getTaskById', () => {
    beforeEach(async () => {
      const taskData = {
        title: 'Test Task for Get',
        description: 'Test Description',
        status: TaskStatus.PENDING,
        dueDate: new Date().toISOString()
      };
      const task = await taskService.createTask(taskData);
      testTaskId = task.id;
    });

    it('should retrieve a task by ID successfully', async () => {
      const result = await taskService.getTaskById(testTaskId);

      expect(result).toBeDefined();
      expect(result!.id).toBe(testTaskId);
      expect(result!.title).toBe('Test Task for Get');
    });

    it('should return null for non-existent task ID', async () => {
      const result = await taskService.getTaskById('non-existent-id');

      expect(result).toBeNull();
    });
  });

  describe('getAllTasks', () => {
    beforeEach(async () => {
      const tasks = [
        {
          title: 'Task 1',
          description: 'Description 1',
          status: TaskStatus.PENDING,
          dueDate: new Date().toISOString()
        },
        {
          title: 'Task 2',
          description: 'Description 2',
          status: TaskStatus.IN_PROGRESS,
          dueDate: new Date().toISOString()
        }
      ];

      for (const taskData of tasks) {
        await taskService.createTask(taskData);
      }
    });

    it('should retrieve all tasks successfully', async () => {
      const result = await taskService.getAllTasks();

      expect(result).toBeDefined();
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(2);
      expect(result[0].title).toBe('Task 2'); // Should be ordered by created_at DESC
      expect(result[1].title).toBe('Task 1');
    });

    it('should return empty array when no tasks exist', async () => {
      // Clear the database
      const db = database.getDatabase();
      await new Promise<void>((resolve, reject) => {
        db.run('DELETE FROM tasks', (err) => {
          if (err) reject(err);
          else resolve();
        });
      });

      const result = await taskService.getAllTasks();

      expect(result).toBeDefined();
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(0);
    });
  });

  describe('updateTask', () => {
    beforeEach(async () => {
      const taskData = {
        title: 'Original Task',
        description: 'Original Description',
        status: TaskStatus.PENDING,
        dueDate: new Date().toISOString()
      };
      const task = await taskService.createTask(taskData);
      testTaskId = task.id;
    });

    it('should update a task successfully', async () => {
      const updateData = {
        title: 'Updated Task',
        status: TaskStatus.COMPLETED
      };

      const result = await taskService.updateTask(testTaskId, updateData);

      expect(result).toBeDefined();
      expect(result!.id).toBe(testTaskId);
      expect(result!.title).toBe(updateData.title);
      expect(result!.status).toBe(updateData.status);
      expect(result!.description).toBe('Original Description'); // Should remain unchanged
    });

    it('should return null for non-existent task ID', async () => {
      const updateData = {
        title: 'Updated Task'
      };

      const result = await taskService.updateTask('non-existent-id', updateData);

      expect(result).toBeNull();
    });
  });

  describe('updateTaskStatus', () => {
    beforeEach(async () => {
      const taskData = {
        title: 'Status Test Task',
        description: 'Test Description',
        status: TaskStatus.PENDING,
        dueDate: new Date().toISOString()
      };
      const task = await taskService.createTask(taskData);
      testTaskId = task.id;
    });

    it('should update task status successfully', async () => {
      const statusData = {
        status: TaskStatus.COMPLETED
      };

      const result = await taskService.updateTaskStatus(testTaskId, statusData);

      expect(result).toBeDefined();
      expect(result!.id).toBe(testTaskId);
      expect(result!.status).toBe(statusData.status);
    });

    it('should return null for non-existent task ID', async () => {
      const statusData = {
        status: TaskStatus.COMPLETED
      };

      const result = await taskService.updateTaskStatus('non-existent-id', statusData);

      expect(result).toBeNull();
    });
  });

  describe('deleteTask', () => {
    beforeEach(async () => {
      const taskData = {
        title: 'Delete Test Task',
        description: 'Test Description',
        status: TaskStatus.PENDING,
        dueDate: new Date().toISOString()
      };
      const task = await taskService.createTask(taskData);
      testTaskId = task.id;
    });

    it('should delete a task successfully', async () => {
      const result = await taskService.deleteTask(testTaskId);

      expect(result).toBe(true);

      // Verify the task is actually deleted
      const deletedTask = await taskService.getTaskById(testTaskId);
      expect(deletedTask).toBeNull();
    });

    it('should return false for non-existent task ID', async () => {
      const result = await taskService.deleteTask('non-existent-id');

      expect(result).toBe(false);
    });
  });
}); 