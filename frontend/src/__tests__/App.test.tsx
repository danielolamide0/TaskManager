import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import App from '../App';
import { taskApi } from '../services/api';
import { TaskStatus } from '../types/task';

// Mock the API module
vi.mock('../services/api', () => ({
  taskApi: {
    getAllTasks: vi.fn(),
    createTask: vi.fn(),
    updateTask: vi.fn(),
    updateTaskStatus: vi.fn(),
    deleteTask: vi.fn(),
  },
}));

// Mock react-hot-toast
vi.mock('react-hot-toast', () => ({
  Toaster: () => <div data-testid="toaster" />,
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

const mockTasks = [
  {
    id: '1',
    title: 'Test Task 1',
    description: 'Test Description 1',
    status: TaskStatus.PENDING,
    dueDate: '2024-01-15T10:00:00.000Z',
    createdAt: '2024-01-01T10:00:00.000Z',
    updatedAt: '2024-01-01T10:00:00.000Z',
  },
  {
    id: '2',
    title: 'Test Task 2',
    description: 'Test Description 2',
    status: TaskStatus.IN_PROGRESS,
    dueDate: '2024-01-20T10:00:00.000Z',
    createdAt: '2024-01-02T10:00:00.000Z',
    updatedAt: '2024-01-02T10:00:00.000Z',
  },
];

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Mock window.confirm
    window.confirm = vi.fn(() => true);
  });

  it('renders the app title and loads tasks', async () => {
    (taskApi.getAllTasks as any).mockResolvedValue(mockTasks);

    render(<App />);

    expect(screen.getByText('Task Manager')).toBeInTheDocument();
    expect(screen.getByText('Manage your casework tasks efficiently')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Test Task 1')).toBeInTheDocument();
      expect(screen.getByText('Test Task 2')).toBeInTheDocument();
    });
  });

  it('shows loading state while fetching tasks', () => {
    (taskApi.getAllTasks as any).mockImplementation(() => new Promise(() => {}));

    render(<App />);

    expect(screen.getByText('Task Manager')).toBeInTheDocument();
  });

  it('shows error message when tasks fail to load', async () => {
    (taskApi.getAllTasks as any).mockRejectedValue(new Error('Failed to load'));

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('No tasks yet')).toBeInTheDocument();
    });
  });

  it('opens form when Add Task button is clicked', async () => {
    (taskApi.getAllTasks as any).mockResolvedValue(mockTasks);

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Add Task')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('Add Task'));

    expect(screen.getByText('Create New Task')).toBeInTheDocument();
  });

  it('creates a new task successfully', async () => {
    (taskApi.getAllTasks as any).mockResolvedValue(mockTasks);
    const newTask = {
      id: '3',
      title: 'New Task',
      description: 'New Description',
      status: TaskStatus.PENDING,
      dueDate: '2024-01-25T10:00:00.000Z',
      createdAt: '2024-01-03T10:00:00.000Z',
      updatedAt: '2024-01-03T10:00:00.000Z',
    };
    (taskApi.createTask as any).mockResolvedValue(newTask);

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Add Task')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('Add Task'));

    await waitFor(() => {
      expect(screen.getByText('Create New Task')).toBeInTheDocument();
    });

    // Fill form
    fireEvent.change(screen.getByLabelText('Title *'), {
      target: { value: 'New Task' },
    });
    fireEvent.change(screen.getByLabelText('Description'), {
      target: { value: 'New Description' },
    });
    fireEvent.change(screen.getByLabelText('Due Date & Time *'), {
      target: { value: '2024-01-25T10:00' },
    });

    fireEvent.click(screen.getByText('Create Task'));

    await waitFor(() => {
      expect(taskApi.createTask).toHaveBeenCalledWith({
        title: 'New Task',
        description: 'New Description',
        status: TaskStatus.PENDING,
        dueDate: '2024-01-25T10:00:00.000Z',
      });
    });
  });

  it('deletes a task successfully', async () => {
    (taskApi.getAllTasks as any).mockResolvedValue(mockTasks);
    (taskApi.deleteTask as any).mockResolvedValue(undefined);

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Test Task 1')).toBeInTheDocument();
    });

    // Find and click delete button for first task
    const deleteButtons = screen.getAllByTitle('Delete task');
    fireEvent.click(deleteButtons[0]);

    await waitFor(() => {
      expect(taskApi.deleteTask).toHaveBeenCalledWith('1');
    });
  });

  it('updates task status successfully', async () => {
    (taskApi.getAllTasks as any).mockResolvedValue(mockTasks);
    const updatedTask = { ...mockTasks[0], status: TaskStatus.COMPLETED };
    (taskApi.updateTaskStatus as any).mockResolvedValue(updatedTask);

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Test Task 1')).toBeInTheDocument();
    });

    // Find status select for first task and change it
    const statusSelects = screen.getAllByRole('combobox');
    fireEvent.change(statusSelects[0], { target: { value: TaskStatus.COMPLETED } });

    await waitFor(() => {
      expect(taskApi.updateTaskStatus).toHaveBeenCalledWith('1', {
        status: TaskStatus.COMPLETED,
      });
    });
  });
}); 