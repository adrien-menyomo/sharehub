const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

const resources = [
  {
    id: 1,
    name: "JavaScript Programming Book",
    category: "Books",
    owner: "Queen",
    location: "Douala",
    status: "Available"
  },
  {
    id: 2,
    name: "Scientific Calculator",
    category: "Electronics",
    owner: "DES",
    location: "Douala",
    status: "Available"
  },
  {
    id: 3,
    name: "HP Laptop",
    category: "Computers",
    owner: "Adrien",
    location: "Douala",
    status: "Available"
  },
  {
  id: 4,
  name: "Computer Networking Textbook",
  category: "Books",
  owner: "Clement",
  location: "Douala",
  status: "Available"
}
]

app.get("/", (req, res) => {
    res.send("Welcome to ShareHub API!");
});

app.get("/resources", (req, res) => {
    res.json(resources);
});

app.get("/resources/:id", (req, res) => {
    const id = Number(req.params.id);
    const resource = resources.find(item => item.id === id);

    if (!resource) {
        return res.status(404).json({ message: "Resource not found" });
    }

    res.json(resource);
});

app.listen(3000, () => {
    console.log("ShareHub API running on http://localhost:3000");
});
