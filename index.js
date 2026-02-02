const express = require('express');
const app = express();
const path = require('path');

app.use(express.json());

// Serve static files from 'public' folder
app.use(express.static('public'));

// In-memory data
let todos = [
  { id: 1, task: "Learn Node.js", done: false },
  { id: 2, task: "Write tests", done: false },
  { id: 3, task: "Build a project", done: true }
];

// TODO: GET /api/todos - Get all todo tasks
app.get('/api/todos', (req, res) => {
  try {
    // 1. Return all todos as JSON
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

// TODO: GET /api/todos/:id - Get a single task by ID
app.get('/api/todos/:id', (req, res) => {
  try {
    // 1. Extract ID from req.params
    const id=req.params.id;
    // 2. Find the task with that ID
    const todo=todos.find(todo=>(todo.id==id));
    
    // 3. If not found, return 404 with error
    if(!todo){
      return res.status(404).json({error:"task not found"});
    }
    // 4. If found, return it with status 200
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

// TODO: POST /api/todos - Create a new task
app.post('/api/todos', (req, res) => {
  try {
    // 1. Extract `task` and `done` from req.body
    const {task,done}=req.body;
    // 2. Validate: If task is missing, return 400
    if(!task){
      return res.status(400).json({message:"task is missing"});
    }
    // 3. Create a new todo object with unique ID
    const newTodo={id:todos.length+1,task,done};
    // 4. Push it to the todos array
    todos.push(newTodo);
    // 5. Respond with 201 and the new todo
    return res.status(201).json(newTodo);
    
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

//  TODO: DELETE /api/todos/:id - Delete a task
app.delete('/api/todos/:id', (req, res) => {
  try {
    // 1. Extract ID from req.params
    const id=req.params.id;
    // 2. Find index of todo in the array
    const todo=todos.findIndex(todo=>(todo.id==id));
    // 3. If not found, return 404
    if(!todo){
      return res.status(404).json({error:"task not found"});
    }
    // 4. Remove item from array
    const deleteUser=todos.splice(todo,1);
   
    // 5. Respond with 204 (no content)
    res.status(204).json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

//  TODO: PUT /api/todos/:id - Update a task
app.put('/api/todos/:id', (req, res) => {
  try {
    // 1. Extract ID from req.params
    const id=req.params.id;
    // 2. Extract updated `task` and `done` from req.body
    const {task,done}=req.body;
    // 3. Find the todo in the array
    const todo=todos.find(todo=>(todo.id==id));
    // 4. If not found, return 404
    if(!todo){
      return res.status(400).json({error:"task not found"});
    }
    // 5. Update task and done fields
    todo.task=task;
    todo.done=done;
    // 6. Respond with updated task
    res.status(200).json(todo);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

// Start server
if (require.main === module) {
  app.listen(3000, () => console.log("Server running at http://localhost:3000"));
}

module.exports = app;
