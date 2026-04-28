const express = require("express");
const app = express();

app.use(express.json());

// Sample data
let movies = [
  { id: 1, name: "Inception", review: "Excellent sci-fi movie!" },
  { id: 2, name: "Interstellar", review: "Amazing space journey!" }
];

// UI + Frontend
app.get("/", (req, res) => {
  res.send(`
<!DOCTYPE html>
<html>
<head>
  <title>🎬 Movie Review</title>

  <style>
    body {
      font-family: 'Segoe UI';
      background: linear-gradient(135deg, #667eea, #764ba2);
      margin: 0;
      color: white;
    }

    header {
      text-align: center;
      padding: 20px;
      font-size: 28px;
      font-weight: bold;
      background: rgba(0,0,0,0.2);
    }

    .container {
      width: 400px;
      margin: 30px auto;
    }

    .box {
      background: rgba(255,255,255,0.1);
      padding: 20px;
      border-radius: 12px;
      backdrop-filter: blur(10px);
      margin-bottom: 20px;
    }

    input, textarea {
      width: 100%;
      padding: 10px;
      margin-top: 10px;
      border: none;
      border-radius: 8px;
      outline: none;
    }

    button {
      width: 100%;
      margin-top: 10px;
      padding: 10px;
      border: none;
      border-radius: 8px;
      background: #00f2fe;
      font-weight: bold;
      cursor: pointer;
    }

    button:hover {
      background: #4facfe;
    }

    .card {
      background: rgba(0,0,0,0.3);
      padding: 12px;
      border-radius: 10px;
      margin-top: 10px;
    }

    .card h3 {
      margin: 0;
      color: #00f2fe;
    }
  </style>
</head>

<body>

<header>🎬 Movie Review System</header>

<div class="container">

  <div class="box">
    <h3>Add Review</h3>
    <input id="name" placeholder="Movie name">
    <textarea id="review" placeholder="Write review..."></textarea>
    <button onclick="addMovie()">Submit</button>
  </div>

  <div id="movieList"></div>

</div>

<script>
  async function fetchMovies() {
    const res = await fetch("/movies");
    const data = await res.json();

    const list = document.getElementById("movieList");
    list.innerHTML = "";

    data.reverse().forEach(m => {
      list.innerHTML += \`
        <div class="card">
          <h3>\${m.name}</h3>
          <p>\${m.review}</p>
        </div>
      \`;
    });
  }

  async function addMovie() {
    const name = document.getElementById("name").value;
    const review = document.getElementById("review").value;

    if (!name || !review) {
      alert("Please fill all fields");
      return;
    }

    await fetch("/movies", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({name, review})
    });

    document.getElementById("name").value = "";
    document.getElementById("review").value = "";

    fetchMovies();
  }

  fetchMovies();
</script>

</body>
</html>
  `);
});

// API routes
app.get("/movies", (req, res) => {
  res.json(movies);
});

app.post("/movies", (req, res) => {
  const { name, review } = req.body;

  if (!name || !review) {
    return res.status(400).json({ message: "All fields required" });
  }

  const newMovie = {
    id: movies.length + 1,
    name,
    review
  };

  movies.push(newMovie);
  res.json(newMovie);
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log("Server running on http://localhost:3000");
});