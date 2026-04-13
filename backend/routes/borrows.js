const express = require('express');
const Borrow = require('../models/Borrow');
const Book = require('../models/Book');
const User = require('../models/User');

const router = express.Router();

// Get all borrows
router.get('/', async (req, res) => {
  try {
    const { search, status } = req.query;
    let query = {};

    if (search) {
      const users = await User.find({ username: { $regex: search, $options: 'i' } }).select('_id');
      const books = await Book.find({ title: { $regex: search, $options: 'i' } }).select('_id');
      
      query.$or = [
        { user: { $in: users.map(u => u._id) } },
        { book: { $in: books.map(b => b._id) } }
      ];
    }

    if (status && status !== 'All Status') {
      query.status = status;
    }

    const borrows = await Borrow.find(query)
      .populate('user', 'username email')
      .populate('book', 'title author');
    
    res.json(borrows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create borrow
router.post('/', async (req, res) => {
  try {
    const { userId, bookId, dueDate } = req.body;

    // Check if book is available
    const book = await Book.findById(bookId);
    if (!book || book.status !== 'Available') {
      return res.status(400).json({ message: 'Book is not available' });
    }

    // Create borrow record
    const borrow = new Borrow({
      user: userId,
      book: bookId,
      dueDate: new Date(dueDate)
    });

    await borrow.save();

    // Update book status
    book.status = 'Borrowed';
    await book.save();

    await borrow.populate('user', 'username email');
    await borrow.populate('book', 'title author');

    res.status(201).json(borrow);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Return book
router.put('/:id/return', async (req, res) => {
  try {
    const borrow = await Borrow.findById(req.params.id);
    if (!borrow) {
      return res.status(404).json({ message: 'Borrow record not found' });
    }

    if (borrow.status !== 'Borrowed') {
      return res.status(400).json({ message: 'Book is already returned' });
    }

    // Update borrow record
    borrow.status = 'Returned';
    borrow.returnDate = new Date();
    await borrow.save();

    // Update book status
    const book = await Book.findById(borrow.book);
    if (book) {
      book.status = 'Available';
      await book.save();
    }

    await borrow.populate('user', 'username email');
    await borrow.populate('book', 'title author');

    res.json(borrow);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
