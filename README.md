# 🚀 LeetCode Clone - Full Stack Coding Platform

A comprehensive full-stack web application that replicates core LeetCode functionality, enabling users to solve coding problems, submit solutions, and receive AI-powered assistance. Built with modern web technologies and designed for scalability.

![License](https://img.shields.io/badge/license-ISC-blue.svg)
![React](https://img.shields.io/badge/React-19.1.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-brightgreen)
![Redis](https://img.shields.io/badge/Cache-Redis-red)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Screenshots](#screenshots)
- [Future Enhancements](#future-enhancements)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### Core Functionality
- **🔐 User Authentication**: Secure JWT-based authentication with bcrypt password hashing
- **📝 Problem Solving**: Interactive code editor powered by Monaco Editor
- **✅ Solution Submission**: Real-time code submission and validation system
- **📊 Submission History**: Track and review all past coding submissions
- **🎥 Video Editorials**: Access comprehensive video solutions for problems
- **🤖 AI-Powered Assistance**: Integrated AI chatbot for doubt resolution using Google GenAI
- **👨‍💼 Admin Panel**: Complete administrative dashboard for content management

### User Features
- Browse and filter coding problems by difficulty and category
- Write and test code in an intuitive Monaco-based code editor
- View detailed problem descriptions and constraints
- Access video tutorials and editorial content
- Chat with AI assistant for problem-solving guidance
- Track personal submission history and progress

### Admin Features
- Create and manage coding problems
- Upload and manage video editorial content
- Delete problems and submissions
- Monitor platform activity
- User management capabilities

## 🛠 Tech Stack

### Frontend
- **Framework**: React 19.1.0
- **Routing**: React Router v7
- **State Management**: Redux Toolkit with React-Redux
- **UI Library**: Tailwind CSS 4.1.7 + DaisyUI 5.0
- **Code Editor**: Monaco Editor (React)
- **Form Handling**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **Build Tool**: Vite 6.3.5
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js with Express 5.1.0
- **Database**: MongoDB with Mongoose ORM
- **Caching**: Redis 5.0
- **Authentication**: JWT (jsonwebtoken) + bcrypt
- **File Storage**: Cloudinary integration
- **AI Integration**: Google GenAI
- **Validation**: Validator.js
- **Middleware**: CORS, Cookie-parser
- **Environment Management**: dotenv

## 🏗 Architecture

```mermaid
graph TB
    subgraph "Frontend Layer"
        A[React App] --> B[Redux Store]
        A --> C[React Router]
        A --> D[Monaco Editor]
    end
    
    subgraph "Backend Layer"
        E[Express Server] --> F[Routes]
        F --> G[Controllers]
        G --> H[Middleware]
        H --> I[Models]
    end
    
    subgraph "Data Layer"
        J[(MongoDB)]
        K[(Redis Cache)]
        L[Cloudinary]
    end
    
    subgraph "External Services"
        M[Google GenAI]
    end
    
    A -->|HTTP/REST| E
    I --> J
    G --> K
    G --> L
    G --> M
    
    style A fill:#61dafb
    style E fill:#68a063
    style J fill:#4db33d
    style K fill:#dc382d
```


### Prerequisites
- Node.js (v18 or higher)
- MongoDB (running instance or MongoDB Atlas account)
- Redis server
- Cloudinary account (for file storage)
- Google GenAI API key

### Installation

#### 1. Clone the repository
```bash
git clone https://github.com/yourusername/leetcode-clone.git
cd leetcode-clone
```

#### 2. Backend Setup
```bash
cd backend
npm install

# Create .env file with the following variables:
# MONGO_URI=your_mongodb_connection_string
# REDIS_URL=your_redis_connection_string
# JWT_SECRET=your_jwt_secret_key
# CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
# CLOUDINARY_API_KEY=your_cloudinary_api_key
# CLOUDINARY_API_SECRET=your_cloudinary_api_secret
# GOOGLE_GENAI_API_KEY=your_google_genai_api_key
# PORT=5000

npm run dev
```

#### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```

The application will be running at:
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## 📁 Project Structure

### Backend Structure
```
backend/
├── src/
│   ├── config/
│   │   ├── db.js              # MongoDB configuration
│   │   └── redis.js           # Redis cache configuration
│   ├── controllers/
│   │   ├── solveDoubt.js      # AI chatbot controller
│   │   ├── userAuthent.js     # Authentication controller
│   │   ├── userProblem.js     # Problem management controller
│   │   ├── userSubmission.js  # Submission handling controller
│   │   └── videoSection.js    # Video editorial controller
│   ├── middleware/
│   │   ├── adminMiddleware.js # Admin authorization
│   │   └── userMiddleware.js  # User authentication
│   ├── models/
│   │   ├── problem.js         # Problem schema
│   │   ├── solutionVideo.js   # Video schema
│   │   ├── submission.js      # Submission schema
│   │   └── user.js            # User schema
│   ├── routes/
│   │   ├── aiChatting.js      # AI chat routes
│   │   ├── problemCreator.js  # Problem CRUD routes
│   │   ├── submit.js          # Submission routes
│   │   ├── userAuth.js        # Auth routes
│   │   └── videoCreator.js    # Video management routes
│   ├── utils/
│   │   ├── problemUtility.js  # Helper functions
│   │   └── validator.js       # Input validation
│   └── index.js               # Express app entry point
├── package.json
└── .env
```

### Frontend Structure
```
frontend/
├── src/
│   ├── components/
│   │   ├── AdminDelete.jsx    # Admin deletion component
│   │   ├── AdminPanel.jsx     # Admin dashboard
│   │   ├── AdminUpload.jsx    # Problem upload component
│   │   ├── AdminVideo.jsx     # Video upload component
│   │   ├── ChatAi.jsx         # AI chatbot component
│   │   ├── Editorial.jsx      # Video editorial viewer
│   │   └── SubmissionHistory.jsx # User submissions
│   ├── pages/
│   │   ├── Admin.jsx          # Admin page
│   │   ├── Homepage.jsx       # Problem list page
│   │   ├── Login.jsx          # Login page
│   │   ├── ProblemPage.jsx    # Problem solver page
│   │   └── Signup.jsx         # Registration page
│   ├── store/
│   │   └── store.js           # Redux store configuration
│   ├── utils/
│   │   └── axiosClient.js     # Axios instance with interceptors
│   ├── authSlice.js           # Redux auth slice
│   ├── App.jsx                # Main app component
│   └── main.jsx               # App entry point
├── index.html
├── package.json
└── vite.config.js
```

## 📡 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

### Problem Endpoints

#### Get All Problems
```http
GET /api/problems
Authorization: Bearer <token>
```

#### Get Single Problem
```http
GET /api/problems/:id
Authorization: Bearer <token>
```

#### Create Problem (Admin)
```http
POST /api/admin/problems
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "title": "Two Sum",
  "description": "Given an array of integers...",
  "difficulty": "Easy",
  "testCases": [...],
  "constraints": "..."
}
```

### Submission Endpoints

#### Submit Solution
```http
POST /api/submit
Authorization: Bearer <token>
Content-Type: application/json

{
  "problemId": "problem_id",
  "code": "function solution() {...}",
  "language": "javascript"
}
```

#### Get User Submissions
```http
GET /api/submissions
Authorization: Bearer <token>
```

### AI Chat Endpoint

#### Chat with AI Assistant
```http
POST /api/ai/chat
Authorization: Bearer <token>
Content-Type: application/json

{
  "message": "How do I solve this problem?",
  "problemContext": "..."
}
```

## 🎯 Key Features Deep Dive

### Monaco Editor Integration
The application uses Monaco Editor (the same editor powering VS Code) to provide:
- Syntax highlighting for multiple languages
- IntelliSense and autocomplete
- Code formatting
- Multi-language support

### Redis Caching Strategy
Redis is used to cache:
- Frequently accessed problems
- User session data
- Submission results
- Reducing database load and improving response times

### AI-Powered Doubt Resolution
Integration with Google GenAI provides:
- Context-aware responses
- Hint generation without giving away solutions
- Explanation of concepts
- Alternative approach suggestions

### JWT Authentication Flow
1. User logs in with credentials
2. Server validates and generates JWT token
3. Token stored in httpOnly cookies
4. Subsequent requests include token for authorization
5. Middleware validates token before processing requests

## 🔒 Security Features

- **Password Hashing**: bcrypt with salt rounds for secure password storage
- **JWT Tokens**: Secure token-based authentication
- **CORS Protection**: Configured CORS for API security
- **Input Validation**: Comprehensive validation using Validator.js
- **Role-Based Access**: Admin and user role separation
- **HttpOnly Cookies**: Preventing XSS attacks

## 🎨 UI/UX Highlights

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Dark/Light Mode**: User preference support via DaisyUI
- **Loading States**: Smooth loading indicators
- **Error Handling**: User-friendly error messages
- **Real-time Feedback**: Instant validation and submission results

## 📊 Database Schema

### User Model
- username (unique)
- email (unique, validated)
- password (hashed)
- role (user/admin)
- submissions []
- createdAt

### Problem Model
- title
- description
- difficulty (Easy/Medium/Hard)
- tags []
- testCases []
- constraints
- solutionVideo (reference)
- submissions []

### Submission Model
- user (reference)
- problem (reference)
- code
- language
- status (Accepted/Wrong Answer/Runtime Error)
- runtime
- memory
- submittedAt

### Solution Video Model
- problem (reference)
- title
- videoUrl (Cloudinary)
- duration
- uploadedBy (admin reference)

## 🚀 Future Enhancements

- [ ] Add support for more programming languages (Python, Java, C++)
- [ ] Implement real-time code execution and testing
- [ ] Add discussion forums for each problem
- [ ] Implement contest feature with leaderboards
- [ ] Add company tags for problems
- [ ] Implement difficulty-based problem recommendations
- [ ] Add social features (follow users, share solutions)
- [ ] Mobile application (React Native)
- [ ] Code comparison with optimal solutions
- [ ] Time and space complexity analysis

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines
- Follow the existing code structure
- Write clear, commented code
- Test your changes thoroughly
- Update documentation as needed

## 📝 License

This project is licensed under the ISC License.

## 👨‍💻 Author

**Deekshith**

## 🙏 Acknowledgments

- LeetCode for inspiration
- Monaco Editor for the code editor component
- Google GenAI for AI capabilities
- Open-source community for amazing tools and libraries

## 📞 Contact & Support

For questions, issues, or suggestions:
- Open an issue on GitHub
- Email: [your-email@example.com]

---

**⭐ If you find this project helpful, please consider giving it a star!**

## 🔗 Links

- [Project Data Sheet](https://www.notion.so/Project-Data-23f3a78e0e2280ef9a95fb1004e5ecb8)
- [Live Demo](#) (Coming Soon)
- [Documentation](#) (Coming Soon)mermaid
graph TB
    subgraph "Frontend Layer"
        A[React App] --> B[Redux Store]
        A --> C[React Router]
        A --> D[Monaco Editor]
    end
    
    subgraph "Backend Layer"
        E[Express Server] --> F[Routes]
        F --> G[Controllers]
        G --> H[Middleware]
        H --> I[Models]
    end
    
    subgraph "Data Layer"
        J[(MongoDB)]
        K[(Redis Cache)]
        L[Cloudinary]
    end
    
    subgraph "External Services"
        M[Google GenAI]
    end
    
    A -->|HTTP/REST| E
    I --> J
    G --> K
    G --> L
    G --> M
    
    style A fill:#61dafb
    style E fill:#68a063
    style J fill:#4db33d
    style K fill:#dc382d
