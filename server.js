require('dotenv').config(); // NEW

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ Connected to MongoDB"))
.catch((err) => {
  console.error("❌ MongoDB connection error:", err);
  process.exit(1);
});

app.use(cors());
app.use(express.json());

// Example Book model
const BookSchema = new mongoose.Schema({
  title: String,
  author: String,
  description: String
});

const Book = mongoose.model('Book', BookSchema);

// GET route
app.get('/books', async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// POST route to add a book
app.post('/books', async (req, res) => {
  try {
    const newBook = new Book(req.body);       // create new book using data sent in request
    const savedBook = await newBook.save();   // save it to MongoDB
    res.status(201).json(savedBook);          // send back the saved book as a response
  } catch (err) {
    res.status(500).json({ error: err.message });  // handle errors
  }
});
app.delete('/books/:id', async (req, res) => {
  try {
    // Find the book by ID and delete it
    const deletedBook = await Book.findByIdAndDelete(req.params.id);

    // If book not found, send 404 response
    if (!deletedBook) return res.status(404).json({ message: 'Book not found' });

    // Otherwise, send success message
    res.json({ message: 'Book deleted successfully' });
  } catch (err) {
    // Send error if something goes wrong
    res.status(500).json({ error: err.message });
  }
});
app.put('/books/:id', async (req, res) => {
  try {
    // Find the book by ID and update it with new data from req.body
    const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });

    // If no book found, send 404 response
    if (!updatedBook) return res.status(404).json({ message: 'Book not found' });

    // Send the updated book back in the response
    res.json(updatedBook);
  } catch (err) {
    // Send error if something goes wrong
    res.status(500).json({ error: err.message });
  }
});
app.put('/books/:id', async (req, res) => {
  try {
    // Find the book by ID and update it with new data from req.body
    const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });

    // If no book found, send 404 response
    if (!updatedBook) return res.status(404).json({ message: 'Book not found' });

    // Send the updated book back in the response
    res.json(updatedBook);
  } catch (err) {
    // Send error if something goes wrong
    res.status(500).json({ error: err.message });
  }
});
app.post('/books', async (req, res) => {
  try {
    // Create a new book using the data from req.body
    const newBook = new Book(req.body);

    // Save the new book to the database
    const savedBook = await newBook.save();

    // Send the saved book as the response
    res.status(201).json(savedBook);
  } catch (err) {
    // Send error if something goes wrong
    res.status(500).json({ error: err.message });
  }
});
app.post('/books', async (req, res) => {
  try {
    const newBook = new Book(req.body);
    const savedBook = await newBook.save();
    res.status(201).json(savedBook);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
