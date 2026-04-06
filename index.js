const app = require("./app");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

mongoose
    .connect("mongodb+srv://dark-world:UjI4cLTckSBCxcXy@cluster0.hf59b0d.mongodb.net/luminabazaar")
    .then((result) => console.log("Connected."))
    .catch((err) => console.log(err));

module.exports = (req, res) => {
  return app(req, res);
};