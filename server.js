const express = require("express");
const path = require("path");

const app = express();

app.use(express.static(__dirname));
app.use("/images", express.static(path.join(__dirname, "images")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

module.exports = app;
