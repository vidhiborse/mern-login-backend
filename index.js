const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const User = require("./models/User");

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(
    "mongodb+srv://vidhi:%23vidhi2007@cluster0.vtmyu3a.mongodb.net/?appName=Cluster0"
  )
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

app.get("/", (req, res) => {
  res.send("Backend is running");
});

/* ---------- SIGNUP ---------- */
app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const user = new User({
      name,
      email,
      password,
    });

    await user.save();
    res.json({ message: "Account created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error creating account" });
  }
});

/* ---------- LOGIN ---------- */
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.json({ message: "User not found ❌" });
    }

    if (user.password !== password) {
      return res.json({ message: "Wrong password ❌" });
    }

    res.json({ message: "Login successful 🎉" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});



const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
