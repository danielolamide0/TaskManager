# HMCTS Task Management System

A modern, full-stack task management application I built for HMCTS caseworkers to efficiently manage their tasks. This system provides a robust API backend and a beautiful, responsive frontend interface as part of my technical test submission.

## 🚀 Features

### Backend API
- **RESTful API** with comprehensive CRUD operations
- **TypeScript** for type safety and better development experience
- **SQLite database** for data persistence
- **Joi validation** for request validation
- **Swagger/OpenAPI documentation** for API endpoints
- **Comprehensive error handling** and logging
- **Unit tests** with Jest

### Frontend Application
- **React 18** with TypeScript for modern UI development
- **Tailwind CSS** for beautiful, responsive design
- **React Hook Form** for form handling and validation
- **React Hot Toast** for user notifications
- **Lucide React** for modern icons
- **Date-fns** for date manipulation
- **Comprehensive testing** with Vitest and React Testing Library

### Core Functionality
- ✅ Create, read, update, and delete tasks
- ✅ Task status management (Pending, In Progress, Completed, Cancelled)
- ✅ Due date tracking with overdue indicators
- ✅ Search and filter tasks
- ✅ Sort tasks by various criteria
- ✅ Real-time task statistics
- ✅ Responsive design for all devices
- ✅ Form validation and error handling

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **TypeScript** for type safety
- **SQLite** for database
- **Joi** for validation
- **Swagger/OpenAPI** for documentation
- **Jest** for testing
- **Helmet** for security
- **CORS** for cross-origin requests

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **React Hook Form** for forms
- **React Hot Toast** for notifications
- **Axios** for API communication
- **Vitest** for testing
- **React Testing Library** for component testing

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

## 🚀 Quick Start

### 1. Clone the repository
```bash
git clone <repository-url>
cd hmcts-task-manager
```

### 2. Install dependencies
```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend && npm install

# Install frontend dependencies
cd ../frontend && npm install

# Return to root
cd ..
```

### 3. Start the development servers
```bash
# Start both backend and frontend in development mode
npm run dev
```

This will start:
- Backend API on `http://localhost:3001`
- Frontend application on `http://localhost:3000`
- API documentation on `http://localhost:3001/api-docs`

### 4. Access the application
- Frontend: http://localhost:3000
- API Documentation: http://localhost:3001/api-docs
- Health Check: http://localhost:3001/health

## 📚 API Documentation

### Base URL
```
http://localhost:3001/api
```

### Endpoints

#### Create Task
```http
POST /tasks
Content-Type: application/json

{
  "title": "Task Title",
  "description": "Task Description (optional)",
  "status": "pending",
  "dueDate": "2024-01-15T10:00:00.000Z"
}
```

#### Get All Tasks
```http
GET /tasks
```

#### Get Task by ID
```http
GET /tasks/{id}
```

#### Update Task
```http
PUT /tasks/{id}
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated Description",
  "status": "in_progress",
  "dueDate": "2024-01-20T10:00:00.000Z"
}
```

#### Update Task Status
```http
PATCH /tasks/{id}/status
Content-Type: application/json

{
  "status": "completed"
}
```

#### Delete Task
```http
DELETE /tasks/{id}
```

### Task Status Values
- `pending` - Task is waiting to be started
- `in_progress` - Task is currently being worked on
- `completed` - Task has been finished
- `cancelled` - Task has been cancelled

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
npm run test:coverage
```

### Frontend Tests
```bash
cd frontend
npm test
npm run test:coverage
```

### Run All Tests
```bash
npm test
```

## 🏗️ Project Structure

```
hmcts-task-manager/
├── backend/                 # Backend API
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── services/        # Business logic
│   │   ├── database/        # Database configuration
│   │   ├── middleware/      # Express middleware
│   │   ├── routes/          # API routes
│   │   ├── types/           # TypeScript types
│   │   ├── validation/      # Joi validation schemas
│   │   └── __tests__/       # Backend tests
│   ├── data/                # SQLite database files
│   └── package.json
├── frontend/                # Frontend application
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API service layer
│   │   ├── types/           # TypeScript types
│   │   ├── test/            # Test setup
│   │   └── __tests__/       # Frontend tests
│   └── package.json
├── package.json             # Root package.json
└── README.md
```

## 🔧 Development

### Backend Development
```bash
cd backend
npm run dev  # Start with hot reload
npm run build  # Build for production
npm start  # Start production build
```

### Frontend Development
```bash
cd frontend
npm run dev  # Start development server
npm run build  # Build for production
npm run preview  # Preview production build
```

### Database
The application uses SQLite for simplicity. The database file is automatically created at `backend/data/tasks.db` when the application starts.

## 🚀 Deployment

### Backend Deployment
1. Build the application:
   ```bash
   cd backend
   npm run build
   ```

2. Start the production server:
   ```bash
   npm start
   ```

### Frontend Deployment
1. Build the application:
   ```bash
   cd frontend
   npm run build
   ```

2. Serve the `dist` folder using any static file server.

## 📝 Environment Variables

### Backend
- `PORT` - Server port (default: 3001)

### Frontend
- `VITE_API_URL` - Backend API URL (default: http://localhost:3001)

## 🤝 Contributing

This is a technical test submission, but if you'd like to contribute:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For questions about this technical test submission, please contact me at danielolamid3@gmail.com

---

**Built with ❤️ by Daniel Olamide for HMCTS Caseworkers** 