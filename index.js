const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const User = {
  username: "babu",
  password: "123",
};

// Home Route
app.get("/", (req, res) => {
  res.send("Backend API is running successfully 🚀");
});

// Login Route
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (
    username === User.username &&
    password === User.password
  ) {
    res.json({
      success: true,
      message: "Login Successful",
    });
  } else {
    res.status(401).json({
      success: false,
      message: "Invalid Username or Password",
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});