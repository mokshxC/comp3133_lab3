const express = require("express");
const mongoose = require("mongoose");
const restaurantRoutes = require("./routes/restaurantRoutes");

const app = express();
const PORT = 3000;

// MongoDB connection 
mongoose
  .connect(
    "mongodb+srv://labuser:Lab03%40Mongo123@cluster0.hynyc9t.mongodb.net/restaurantDB"
  )
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use(express.json());
app.use("/", restaurantRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
