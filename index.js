const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const User = {
  username: "babu",
  password: "123"
};

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === User.username && password === User.password) {
    res.json({ success: true });
  } else {
    res.status(401).json({ success: false });
  }
});

// ✅ Use dynamic port for Render
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
