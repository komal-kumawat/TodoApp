const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173"
}));

// Connect to MongoDB
mongoose.connect("mongodb+srv://komalK:komal%40123@atlascluster.fukzabb.mongodb.net/todoDB")
.then(() => console.log("✅ Connected to MongoDB"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// Define Todo Schema
const todoSchema = new mongoose.Schema({
  id: Number,
  title: String,
  isCompleted:{type:Boolean , default:false}
});

// Create Model
const Todo = mongoose.model("Todo", todoSchema);

// GET todos
app.get("/todos", async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});

// POST todo
app.post("/todos", async (req, res) => {
  const todo = new Todo(req.body);
  await todo.save();
  res.status(201).json("todo added successfully");
});

// DELETE todo
app.delete("/todos/:id", async (req, res) => {
  await Todo.deleteOne({ id: Number(req.params.id) });
  res.status(204).end();
});

//update the todo status
app.put("/todos/:id" , async(req , res)=>{
    const {isCompleted} = req.body;
    await Todo.updateOne({id:Number(req.params.id)} , {isCompleted});
    res.json({message:"Todo updated"});
})

// Start Server
app.listen(3000, () => {
  console.log("server running on port 3000");
});
