import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import { MongoMemoryServer } from 'mongodb-memory-server';
import Student from './models/Student.js';
import authRoutes from './routes/auth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_development';

app.use(cors()); // Allow all for simplicity in production
app.use(express.json());

// connect to DB
const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGO_URI || process.env.MONGODB_URI;
        if (!mongoURI) throw new Error("No Mongo URI provided");
        
        await mongoose.connect(mongoURI);
        console.log("Connected to MongoDB Atlas");
    } catch (err) {
        console.log("Atlas connection failed. Reason:", err.message);
        // Only use memory server in local dev, not production
        if (process.env.NODE_ENV !== 'production') {
            try {
                const mongoServer = await MongoMemoryServer.create();
                const uri = mongoServer.getUri();
                await mongoose.connect(uri);
                console.log("Connected to Local In-Memory MongoDB successfully! (Offline Mode)");
            } catch (memErr) {
                console.error("Failed to start Mem DB:", memErr);
            }
        } else {
            console.error("PRODUCTION ERROR: Could not connect to MongoDB Atlas. Ensure MONGO_URI is set in Render Dashboard.");
            process.exit(1);
        }
    }
};
connectDB();

// auth routes
app.use('/api/auth', authRoutes);

// logging middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Authentication Middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN
    
    if (!token) return res.status(401).json({ message: "Access Denied" });

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ message: "Invalid Token" });
        req.user = user;
        next();
    });
};

// API routes (Protected)
app.get("/students", authenticateToken, async (req, res) => {
  try {
      const students = await Student.find({});
      res.json(students);
  } catch (error) {
      res.status(500).json({ message: "Server error" });
  }
});

app.post('/students', authenticateToken, async (req, res) => {
  try {
      const { name, roll, course, gender } = req.body;
      const newStudent = new Student({ name, roll, course, gender });
      await newStudent.save();
      res.json({ message: 'new student added', student: newStudent });
  } catch (error) {
      if (error.code === 11000) {
          return res.status(400).json({ message: "Roll number already exists" });
      }
      res.status(500).json({ message: "Server error" });
  }
});

app.delete('/students/:id', authenticateToken, async (req, res) => {
    try {
        const id = req.params.id;
        await Student.findByIdAndDelete(id);
        res.json({ message: 'student deleted', id });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

app.delete('/students', authenticateToken, async (req, res) => {
    try {
        await Student.deleteMany({});
        res.json({ message: 'all students cleared' });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});
