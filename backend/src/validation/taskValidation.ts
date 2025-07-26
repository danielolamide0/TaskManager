import Joi from 'joi';
import { TaskStatus } from '../types/task';

export const createTaskSchema = Joi.object({
  title: Joi.string().required().min(1).max(255).messages({
    'string.empty': 'Title is required',
    'string.min': 'Title must be at least 1 character long',
    'string.max': 'Title must not exceed 255 characters'
  }),
  description: Joi.string().optional().max(1000).messages({
    'string.max': 'Description must not exceed 1000 characters'
  }),
  status: Joi.string().valid(...Object.values(TaskStatus)).required().messages({
    'any.only': 'Status must be one of: pending, in_progress, completed, cancelled'
  }),
  dueDate: Joi.string().isoDate().required().messages({
    'string.isoDate': 'Due date must be a valid ISO date string'
  })
});

export const updateTaskSchema = Joi.object({
  title: Joi.string().optional().min(1).max(255).messages({
    'string.min': 'Title must be at least 1 character long',
    'string.max': 'Title must not exceed 255 characters'
  }),
  description: Joi.string().optional().max(1000).messages({
    'string.max': 'Description must not exceed 1000 characters'
  }),
  status: Joi.string().valid(...Object.values(TaskStatus)).optional().messages({
    'any.only': 'Status must be one of: pending, in_progress, completed, cancelled'
  }),
  dueDate: Joi.string().isoDate().optional().messages({
    'string.isoDate': 'Due date must be a valid ISO date string'
  })
});

export const updateTaskStatusSchema = Joi.object({
  status: Joi.string().valid(...Object.values(TaskStatus)).required().messages({
    'any.only': 'Status must be one of: pending, in_progress, completed, cancelled'
  })
});

export const taskIdSchema = Joi.object({
  id: Joi.string().uuid().required().messages({
    'string.guid': 'Task ID must be a valid UUID'
  })
}); 