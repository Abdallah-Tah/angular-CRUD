# Posts CRUD Application

A complete CRUD application built with Angular 18 (standalone components, signals) for the frontend and Node.js with Express + SQLite for the backend.

## Features

- **Backend (Node.js + Express + SQLite)**:
  - SQLite database with posts table (id, title, body, created_at)
  - REST API endpoints for full CRUD operations
  - CORS enabled for cross-origin requests

- **Frontend (Angular 18)**:
  - Standalone components with Angular 18 features
  - Signals for reactive state management
  - Reactive forms with validation
  - TailwindCSS for modern styling
  - Modal-based form for create/edit operations

## Project Structure

```
angular-CRUD/
├── backend/
│   ├── package.json
│   ├── server.js
│   ├── database.js
│   └── posts.db (created automatically)
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── models/post.ts
│   │   │   ├── services/posts.service.ts
│   │   │   ├── app.component.ts
│   │   │   ├── app.component.html
│   │   │   └── app.config.ts
│   │   └── styles.css
│   └── package.json
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/posts` | Get all posts |
| GET | `/posts/:id` | Get single post |
| POST | `/posts` | Create new post |
| PUT | `/posts/:id` | Update post |
| DELETE | `/posts/:id` | Delete post |

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

The backend server will start on `http://localhost:3000`

For development with auto-restart:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
ng serve
```

The frontend application will be available at `http://localhost:4200`

## Usage

1. Start both backend and frontend servers
2. Open your browser to `http://localhost:4200`
3. Use the "Add New Post" button to create posts
4. Click "Edit" on any post to modify it
5. Click "Delete" to remove posts (with confirmation)

## Database Schema

The SQLite database contains a single `posts` table:

```sql
CREATE TABLE posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## Technologies Used

### Backend
- Node.js
- Express.js
- SQLite3
- CORS

### Frontend
- Angular 18
- TypeScript
- TailwindCSS
- RxJS
- Angular Reactive Forms

## Development

### Backend Development
- The server uses `nodemon` for development with auto-restart
- SQLite database file is created automatically on first run
- API includes proper error handling and validation

### Frontend Development
- Uses Angular 18 standalone components
- Signals for reactive state management
- Modern Angular control flow (@if, @for)
- TailwindCSS for responsive design
- Form validation with user feedback

## Production Considerations

For production deployment:

1. **Backend**:
   - Set proper environment variables
   - Use a production-ready database
   - Implement proper logging and monitoring
   - Add authentication and authorization

2. **Frontend**:
   - Build for production: `ng build --configuration=production`
   - Configure proper API endpoints
   - Implement error handling and loading states
   - Add proper SEO and meta tags