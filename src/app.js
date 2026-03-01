const express = require("express");
const { connectDB, sequelize } = require("./config/database");
const User = require("./models/user.model");

const app = express();
app.use(express.json());

app.post("/users", async (req, res) => {
  try {
    const user = await User.create({
      name: req.body.name,
      email: req.body.email
    });

    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
app.get("/users", async (req, res) => {
  const users = await User.findAll();
  res.json(users);
});
app.get("/users/:id", async (req, res) => {
  const user = await User.findByPk(req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
});
app.put("/users/:id", async (req, res) => {
  const [updated] = await User.update(req.body, {
    where: { id: req.params.id }
  });

  if (!updated) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({ message: "User updated successfully" });
});
app.delete("/users/:id", async (req, res) => {
  const deleted = await User.destroy({
    where: { id: req.params.id }
  });

  if (!deleted) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({ message: "User deleted successfully" });
});
const Person = require("./models/person.model");

app.post("/people", async (req, res) => {
  try {
    const person = await Person.create(req.body);
    res.status(201).json(person);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get("/people", async (req, res) => {
  const people = await Person.findAll();
  res.json(people);
});
async function startServer() {
  await connectDB();

  await sequelize.sync(); 
  console.log("Tables synced");

  app.listen(3000, () => {
    console.log("Server running on port 3000");
  });
}

startServer();