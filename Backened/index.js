 import express from 'express';
 import cors from "cors";
 import { v4 as uuidv4 } from 'uuid';
 const app = express();

app.use(cors());

app.use(express.json())
app.use(express.urlencoded({extended:true}))

 let blogs = [
  {
    id: uuidv4(),
    title: "How to Stay Consistent with Gym Workouts",
    author: "Yash Verma",
    content: "Consistency is the key to building strength and stamina. Here are 5 practical tips to stay motivated...",
    tags: ["fitness", "motivation", "health"],
    date: "2025-10-06",
    likes: 120,
  },
  {
     id: uuidv4(),
    title: "Understanding Node.js Event Loop",
    author: "Amit Sharma",
    content: "The Node.js event loop is what allows Node to perform non-blocking I/O operations efficiently...",
    tags: ["javascript", "nodejs", "backend"],
    date: "2025-10-05",
    likes: 95,
  },
  {
    id: uuidv4(),
    title: "10 High-Protein Vegetarian Foods",
    author: "Priya Mehta",
    content: "If you're vegetarian and want to hit your protein goals, here are 10 great sources of plant-based protein...",
    tags: ["nutrition", "vegetarian", "diet"],
    date: "2025-10-03",
    likes: 210,
  },
  {
    id: uuidv4(),
    title: "A Beginner’s Guide to React Hooks",
    author: "Rohan Gupta",
    content: "React Hooks simplify state management and lifecycle methods in functional components...",
    tags: ["react", "frontend", "javascript"],
    date: "2025-10-01",
    likes: 180,
  }
];


 app.get("/blogs", (req, res) => {
    res.json(blogs)
 })

 app.post("/newblog", (req, res) => {
    console.log("api ran")
//    console.log(req.body)
blogs.push({...req.body, id :uuidv4()})
res.status(200).json({ message: "blog added" });
   
 })

 app.delete("/delete/:id", (req, res) => {
    console.log(req.params.id)
    const filteredBlogs = blogs.filter((item) => {
        return item.id != req.params.id
    })
    blogs = filteredBlogs;
    res.status(200).json(blogs)
 })

 app.listen(8080, () => {
    console.log("server running on 8080 port..")
 })