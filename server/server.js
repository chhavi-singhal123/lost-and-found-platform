const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-for-local-dev-only';
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

// In-memory data stores
let users = [];
let items = [];
let messages = [];

// Setup local image storage
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// Middleware
app.use(express.json());
app.use(cors({
  origin: FRONTEND_URL,
  credentials: true,
}));
app.use('/uploads', express.static(uploadDir));

const getBaseUrl = (req) => `${req.protocol}://${req.get('host')}`;

// Auth middleware
const protect = (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = users.find(u => u.id === decoded.id);
      if (!req.user) {
        return res.status(401).json({ message: 'User not found' });
      }
      next();
    } catch (error) {
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }
  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// Auth routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, phone = '', department = 'General' } = req.body;

    // Check if user exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = {
      id: Date.now().toString(),
      name,
      email,
      password: hashedPassword,
      phone,
      department: 'General',
    };

    users.push(user);

    // Create JWT
    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Item routes
app.post('/api/items', protect, upload.single('image'), (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'User not found' });
    }

    const { title, description, category, status, location, contactEmail, contactPhone } = req.body;

    let imageUrl = '';
    if (req.file) {
      imageUrl = `${getBaseUrl(req)}/uploads/${req.file.filename}`;
    }

    const item = {
      _id: Date.now().toString(),
      title,
      description,
      category,
      status,
      location,
      imageUrl,
      contactEmail,
      contactPhone,
      postedBy: {
        _id: req.user.id,
        name: req.user.name,
        email: req.user.email,
        phone: req.user.phone,
      },
      createdAt: new Date().toISOString(),
    };

    items.unshift(item);
    res.status(201).json(item);
  } catch (error) {
    console.error('Error posting item:', error);
    res.status(500).json({ message: 'Server Error' });
  }
});

app.get('/api/items', (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 6;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    const paginatedItems = items.slice(startIndex, endIndex);
    const totalPages = Math.ceil(items.length / limit);

    res.json({
      items: paginatedItems,
      totalPages,
      currentPage: page,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

app.put('/api/items/:id', protect, (req, res) => {
  try {
    const itemIndex = items.findIndex(i => i._id === req.params.id);
    if (itemIndex === -1) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Check ownership
    if (items[itemIndex].postedBy._id !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    items[itemIndex] = { ...items[itemIndex], ...req.body };
    res.json(items[itemIndex]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

app.delete('/api/items/:id', protect, (req, res) => {
  try {
    const itemIndex = items.findIndex(i => i._id === req.params.id);
    if (itemIndex === -1) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Check ownership
    if (items[itemIndex].postedBy._id !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    items.splice(itemIndex, 1);
    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Message routes
app.post('/api/messages/:itemId', protect, (req, res) => {
  try {
    const { message } = req.body;
    const item = items.find(i => i._id === req.params.itemId);
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    const newMessage = {
      _id: Date.now().toString(),
      message,
      sender: {
        _id: req.user.id,
        name: req.user.name,
        email: req.user.email,
      },
      item: {
        _id: item._id,
        title: item.title,
      },
      createdAt: new Date().toISOString(),
    };

    messages.unshift(newMessage);
    res.status(201).json(newMessage);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

app.get('/api/messages', protect, (req, res) => {
  try {
    // Filter messages that are relevant to the user (either sent by them or about their items)
    const userMessages = messages.filter(msg => 
      msg.sender._id === req.user.id || 
      items.find(i => i._id === msg.item._id)?.postedBy._id === req.user.id
    );
    res.json(userMessages);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Test route
app.get('/', (req, res) => {
  res.send('Campus Lost & Found API Running...');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
