# Library Management System - MERN Stack

A modern library management system built with the MERN stack (MongoDB, Express, React, Node.js) and styled with Tailwind CSS.

## Features

- **Authentication**: Secure login system with role-based access (Admin, Librarian, Member)
- **Dashboard**: Overview with statistics and quick actions
- **Books Management**: Add, edit, delete, and search books
- **User Management**: Manage library members and staff
- **Borrow Management**: Track book borrowing and returns
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Technology Stack

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **JWT**: Authentication tokens
- **bcryptjs**: Password hashing
- **CORS**: Cross-origin resource sharing

### Frontend
- **React**: User interface library
- **React Router**: Client-side routing
- **Axios**: HTTP client
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS transformation tool

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v14 or higher)
- **npm** (v6 or higher)
- **MongoDB** (installed and running)

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd library-management
```

### 2. Backend Setup

Navigate to the backend directory:
```bash
cd backend
```

Install dependencies:
```bash
npm install
```

Create a `.env` file in the backend directory:
```env
MONGODB_URI=mongodb://localhost:27017/library-management
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
```

Seed the database with initial data:
```bash
npm run seed
```

Start the backend server:
```bash
npm run dev
```

The backend will be running on `http://localhost:5000`

### 3. Frontend Setup

Navigate to the frontend directory:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Start the frontend development server:
```bash
npm start
```

The frontend will be running on `http://localhost:3000`

## Default Login Credentials

After seeding the database, you can use these credentials to login:

- **Admin**: 
  - Username: `admin`
  - Password: `admin123`

- **Librarian**: 
  - Username: `librarian`
  - Password: `librarian123`

- **Member**: 
  - Username: `member`
  - Password: `member123`

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Books
- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get single book
- `POST /api/books` - Create new book
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get single user
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Borrows
- `GET /api/borrows` - Get all borrow records
- `POST /api/borrows` - Create new borrow
- `PUT /api/borrows/:id/return` - Return borrowed book

## Project Structure

```
library-management/
├── backend/
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── server.js        # Express server
│   ├── seed.js          # Database seeding script
│   └── package.json
├── frontend/
│   ├── public/          # Static files
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── context/     # React context
│   │   ├── App.js       # Main App component
│   │   └── index.js     # Entry point
│   └── package.json
└── README.md
```

## Usage

1. **Start MongoDB**: Make sure MongoDB is running on your system
2. **Start Backend**: Run `npm run dev` in the backend directory
3. **Start Frontend**: Run `npm start` in the frontend directory
4. **Open Browser**: Navigate to `http://localhost:3000`
5. **Login**: Use the default credentials provided above

## Features in Detail

### Dashboard
- View library statistics (total books, users, borrowed books, overdue books)
- Recent activities feed
- Quick navigation to different sections

### Books Management
- Add new books with title, author, ISBN, and category
- Search and filter books by title, author, or category
- View book status (Available/Borrowed)
- Edit and delete books

### User Management
- Add new users with roles (Admin, Librarian, Member)
- Search and filter users by name or role
- View user details and member since date
- Edit and delete users

### Borrow Management
- Borrow books to users with due dates
- Track borrowed books and their status
- Return borrowed books
- Search borrow records by user or book

## Development

### Running in Development Mode

For development, it's recommended to run both backend and frontend in development mode:

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm start
```

### Environment Variables

Backend `.env` file:
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens
- `PORT`: Backend server port (default: 5000)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test your changes
5. Submit a pull request

## License

This project is licensed under the ISC License.

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**:
   - Make sure MongoDB is installed and running
   - Check the MONGODB_URI in your .env file

2. **Port Already in Use**:
   - Change the PORT in backend/.env or frontend package.json
   - Kill the process using the port

3. **CORS Error**:
   - Make sure the backend is running when accessing the frontend
   - Check the CORS configuration in server.js

4. **Dependencies Not Found**:
   - Run `npm install` in both backend and frontend directories
   - Delete `node_modules` and `package-lock.json` then reinstall

### Getting Help

If you encounter any issues not covered here, please:
1. Check the console for error messages
2. Verify all environment variables are set correctly
3. Ensure MongoDB is running
4. Check that all dependencies are installed
