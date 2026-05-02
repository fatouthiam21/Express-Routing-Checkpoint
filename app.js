const express = require("express");
const app = express();
const timeCheck = require("./middleware/timeCheck");

app.set("view engine", "ejs");
app.use(express.static("public"));

// Middleware global
app.use(timeCheck);

// Routes
app.get("/", (req, res) => {
  res.render("home");
});

app.get("/services", (req, res) => {
  res.render("services");
});

app.get("/contact", (req, res) => {
  res.render("contact");
});

app.listen(3000, () => {
  console.log("Serveur lancé sur http://localhost:3000");
});