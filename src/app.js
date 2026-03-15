const express = require("express");
const { connectDB, sequelize } = require("./config/database");
const User = require("./models/user.model");
const Person = require("./models/person.model");
const Order = require("./models/order.model");
const app = express();
app.use(express.json());

const Astronaut = require("./models/astronaut.model");
const SpaceSuit = require("./models/spacesuit.model");

const Actor = require("./models/actor.model");
const Movie = require("./models/movie.model");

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

Person.hasMany(Order, { foreignKey: "cus_id" });
Order.belongsTo(Person, { foreignKey: "cus_id" });

app.post("/orders", async (req, res) => {
  try {
    const order = await Order.create(req.body);
    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get("/people-with-orders", async (req, res) => {
  const people = await Person.findAll({
    include: Order
  });

  res.json(people);
});

// one - one
Astronaut.hasOne(SpaceSuit, { foreignKey: "astronautId" });
SpaceSuit.belongsTo(Astronaut, { foreignKey: "astronautId" });
app.post("/astronauts", async (req, res) => {
  const astronaut = await Astronaut.create(req.body);
  res.json(astronaut);
});

app.post("/spacesuits", async (req, res) => {
  const suit = await SpaceSuit.create(req.body);
  res.json(suit);
});

app.get("/astronauts-with-suit", async (req, res) => {
  const data = await Astronaut.findAll({
    include: SpaceSuit
  });
  res.json(data);
}); 

// many - many
Actor.belongsToMany(Movie, {
  through: "actor_movies",
  foreignKey: "actorId",
  otherKey: "movieId"
});

Movie.belongsToMany(Actor, {
  through: "actor_movies",
  foreignKey: "movieId",
  otherKey: "actorId"
});

app.post("/actors", async (req, res) => {
  const actor = await Actor.create(req.body);
  res.json(actor);
});

app.post("/movies", async (req, res) => {
  const movie = await Movie.create(req.body);
  res.json(movie);
});

app.post("/assign", async (req, res) => {
  const { actorId, movieId } = req.body;

  const actor = await Actor.findByPk(actorId);
  const movie = await Movie.findByPk(movieId);

  await actor.addMovie(movie);

  res.json({ message: "Actor assigned to movie" });
});

app.get("/movies-with-actors", async (req, res) => {
  const movies = await Movie.findAll({
    include: Actor
  });
  res.json(movies);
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