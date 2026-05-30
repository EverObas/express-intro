const express = require('express');
const app = express();

// MIDDLEWARE PRACTICE
 
// Built-in middleware allows Express to read JSON data sent in requests
// treq.body will be empty when someone sends JSON data without this
app.use(express.json());
 
// Built-in middleware serves files from the public folder
// If someone visits /index.html, Express will send back the public/index.html file

app.use(express.static('public'));
 
// Custom logging middleware runs on every single request and logs the method and url of every request that comes in
app.use((req, res, next) => {
  console.log(`Request: ${req.method} ${req.url}`);
  next(); // moves on to the next middleware or route
});
 
// Custom request timing middleware tracks how long each request takes
app.use((req, res, next) => {
  const startTime = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    console.log(`Request to ${req.url} took ${duration}ms`);
  });
  next();
});
 
// Route-specific authentication middleware only runs on protected routes
const authMiddleware = (req, res, next) => {
  const token = req.headers['authorization'];
  if (token === 'mySecretToken') {
    next(); // token is correct, move on
  } else {
    res.status(401).json({ message: 'Unauthorized! Please provide a valid token.' });
  }
};

// EXPRESS SETUP & BASIC SERVER
 
// Basic routes
app.get('/', (req, res) => {
  res.send('Welcome to my Express server!');
});
 
app.get('/about', (req, res) => {
  res.send('This is the about page!');
});
 
app.get('/contact', (req, res) => {
  res.send('This is the contact page!');
});
 
// REQUEST & RESPONSE OBJECTS
 
// Exploring request properties
app.get('/request-info', (req, res) => {
  res.json({
    method: req.method,
    url: req.url,
    headers: req.headers,
  });
});
 
// Route parameters :id is a dynamic value in the URL like visiting /users/1 will give us req.params.id = '1'
app.get('/users/:id', (req, res) => {
  const userId = req.params.id;
  res.json({ message: `Getting user with id ${userId}` });
});
 
// Query parameters like visiting /search?name=john and will give us req.query.name = 'john'
app.get('/search', (req, res) => {
  const name = req.query.name;
  res.json({ message: `Searching for ${name}` });
});
 
// POST request with body data
app.post('/submit', (req, res) => {
  const data = req.body;
  res.json({ message: 'Data received!', data: data });
});
 
// Setting custom headers on a response
app.get('/custom-headers', (req, res) => {
  res.setHeader('X-My-Custom-Header', 'HelloFromExpress');
  res.json({ message: 'Check the response headers!' });
});
 
// Working with cookies
app.get('/set-cookie', (req, res) => {
  res.setHeader('Set-Cookie', 'username=John');
  res.json({ message: 'Cookie has been set!' });
});
 
app.get('/get-cookie', (req, res) => {
  const cookies = req.headers.cookie;
  res.json({ cookies: cookies });
});
 

// COMPLETE EXPRESS APPLICATION - BLOG API
 
// In-memory storage this is our "database" stored in an array and will reset every time the server restarts
let posts = [];
let nextId = 1;
 
// GET all posts
app.get('/posts', (req, res) => {
  res.status(200).json(posts);
});
 
// GET a single post by id
app.get('/posts/:id', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (!post) {
    res.status(404).json({ message: 'Post not found!' });
  } else {
    res.status(200).json(post);
  }
});
 
// POST - create a new post
app.post('/posts', (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    res.status(400).json({ message: 'Title and content are required!' });
  } else {
    const newPost = { id: nextId++, title, content };
    posts.push(newPost);
    res.status(201).json(newPost);
  }
});
 
// PUT - update an existing post
app.put('/posts/:id', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (!post) {
    res.status(404).json({ message: 'Post not found!' });
  } else {
    post.title = req.body.title;
    post.content = req.body.content;
    res.status(200).json(post);
  }
});
 
// DELETE - delete a post
app.delete('/posts/:id', (req, res) => {
  const postIndex = posts.findIndex(p => p.id === parseInt(req.params.id));
  if (postIndex === -1) {
    res.status(404).json({ message: 'Post not found!' });
  } else {
    posts.splice(postIndex, 1);
    res.status(200).json({ message: 'Post deleted successfully!' });
  }
});
 
// Protected route using the auth middleware we created above
app.get('/protected', authMiddleware, (req, res) => {
  res.json({ message: 'You have access to this protected route!' });
});
 
 
// Error handling middleware
 
// This runs when an error is passed to next(err) anywhere in the app
// It must have 4 parameters - err, req, res, next
app.use((err, req, res, next) => {
  console.log(`Error: ${err.message}`);
  res.status(500).json({ message: 'Something went wrong on the server!' });
});
 
 
// Start the server
app.listen(3000, () => {
  console.log(`Server is running on port 3000`);
});