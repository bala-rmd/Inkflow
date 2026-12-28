const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// In-memory "database"
let blogs = [
  {
    id: 1,
    img: "/Eren.png",
    title: "Eren Yeager (from Server)",
    content: "Eren Yeager (also spelled Eren Jaeger) is the central protagonist of the Attack on Titan manga and anime series created by Hajime Isayama...",
    author: "Admin",
    userId: 1
  },
  {
    id: 2,
    img: "/bmw.jpeg",
    title: "BMW M4 (from Server)",
    content: "The BMW M4 is a high-performance luxury sports coupe renowned for its powerful twin-turbo inline-six engine...",
    author: "Admin",
    userId: 1
  }
];

let drafts = [
  {
    id: 101,
    title: "Future of AI Draft",
    content: "Artificial Intelligence is evolving rapidly...",
    author: "Admin",
    userId: 1
  }
];

// GET all blogs
app.get('/api/blogs', (req, res) => {
  res.json(blogs);
});

// POST a new blog
app.post('/api/blogs', (req, res) => {
  const newBlog = { ...req.body, id: Date.now() };
  blogs.push(newBlog);
  res.status(201).json(newBlog);
});

// DELETE a blog
app.delete('/api/blogs/:id', (req, res) => {
  const { id } = req.params;
  blogs = blogs.filter(blog => blog.id !== parseInt(id));
  res.status(204).send();
});

// DRAFTS Endpoints
app.get('/api/drafts', (req, res) => {
  res.json(drafts);
});

app.post('/api/drafts', (req, res) => {
  const newDraft = { ...req.body, id: Date.now() };
  drafts.push(newDraft);
  res.status(201).json(newDraft);
});

app.delete('/api/drafts/:id', (req, res) => {
  const { id } = req.params;
  drafts = drafts.filter(d => d.id !== parseInt(id));
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
