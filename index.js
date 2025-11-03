import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

console.log(" Mongo URI:", process.env.MONGODB_URI);

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error(" DB connection error:", err.message));

app.get("/", (req, res) => {
  res.send("Student Management System API");
});

app.post("/Students", async (req, res) => {
  try {
    const student = new Student(req.body);
    const savedStudent = await student.save();
    res.status(201).json(savedStudent);
    } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.get("/Students", async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

app.get("/Students/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get("/Students/search/:name", async (req, res) => {
  try {
    const students = await Student.find({ name: new RegExp(req.params.name, 'i') });


