require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const postRoutes = require("./routes/postRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true })); // читає дані з форми

app.get("/", (req, res) => res.redirect("/posts"));
app.use(postRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server has been started on PORT ${PORT}...`);
    });
  })
  .catch((error) => console.log("DB error:", error.message));