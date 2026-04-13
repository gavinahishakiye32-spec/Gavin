const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Book = require('./models/Book');

require('dotenv').config();

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/library-management');
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Book.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    const adminUser = new User({
      username: 'admin',
      email: 'admin@library.com',
      password: hashedPassword,
      role: 'Admin',
      phone: '555-0100'
    });
    await adminUser.save();

    // Create librarian user
    const librarianPassword = await bcrypt.hash('librarian123', salt);
    const librarianUser = new User({
      username: 'librarian',
      email: 'librarian@library.com',
      password: librarianPassword,
      role: 'Librarian',
      phone: '555-0101'
    });
    await librarianUser.save();

    // Create member user
    const memberPassword = await bcrypt.hash('member123', salt);
    const memberUser = new User({
      username: 'member',
      email: 'member@library.com',
      password: memberPassword,
      role: 'Member',
      phone: '555-0102'
    });
    await memberUser.save();

    // Create sample books
    const books = [
      {
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        isbn: '978-0-7432-7356-5',
        category: 'Fiction',
        status: 'Available'
      },
      {
        title: '1984',
        author: 'George Orwell',
        isbn: '978-0-452-28423-4',
        category: 'Fiction',
        status: 'Available'
      },
      {
        title: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        isbn: '978-0-06-112008-4',
        category: 'Fiction',
        status: 'Available'
      },
      {
        title: 'Pride and Prejudice',
        author: 'Jane Austen',
        isbn: '978-0-14-143951-8',
        category: 'Fiction',
        status: 'Available'
      },
      {
        title: 'The Catcher in the Rye',
        author: 'J.D. Salinger',
        isbn: '978-0-316-76948-0',
        category: 'Fiction',
        status: 'Available'
      },
      {
        title: 'A Brief History of Time',
        author: 'Stephen Hawking',
        isbn: '978-0-553-38016-3',
        category: 'Science',
        status: 'Available'
      },
      {
        title: 'Sapiens',
        author: 'Yuval Noah Harari',
        isbn: '978-0-06-231609-7',
        category: 'Non-Fiction',
        status: 'Available'
      },
      {
        title: 'The Art of War',
        author: 'Sun Tzu',
        isbn: '978-1-59030-225-5',
        category: 'History',
        status: 'Available'
      }
    ];

    await Book.insertMany(books);
    console.log('Sample books created');

    console.log('Seed data created successfully!');
    console.log('Login credentials:');
    console.log('Admin: username=admin, password=admin123');
    console.log('Librarian: username=librarian, password=librarian123');
    console.log('Member: username=member, password=member123');

    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding data:', error);
    mongoose.connection.close();
  }
};

seedData();
