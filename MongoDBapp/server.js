
const express = require('express');
const mongoose = require('mongoose');
const app = express();
const path = require('path');

// Read HTML form data
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/StudentData")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));

// Create student schema
const studentSchema = new mongoose.Schema({
    name: String,
    email: String,
    rollno: Number,
    branch: String
});

// Create student model
const Student = mongoose.model("Student", studentSchema);

// Display HTML form
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Store student data in MongoDB
app.post('/addstudent', async (req, res) => {
    try {
        const student = new Student({
            name: req.body.name,
            email: req.body.email,
            rollno: req.body.rollno,
            branch: req.body.branch
        });

        await student.save();

        res.send("Student added successfully!");
    } catch (err) {
        res.send("Error: " + err.message);
    }
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
