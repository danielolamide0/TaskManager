import { Request, Response, NextFunction } from 'express';
import { Schema } from 'joi';
import { ApiResponse } from '../types/task';

export const validateRequest = (schema: Schema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req.body);
    
    if (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: error.details[0].message
      };
      return res.status(400).json(response);
    }
    
    next();
  };
};

export const validateParams = (schema: Schema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req.params);
    
    if (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: error.details[0].message
      };
      return res.status(400).json(response);
    }
    
    next();
  };
}; 