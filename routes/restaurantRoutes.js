const express = require("express");
const Restaurant = require("../models/restaurant");

const router = express.Router();

/* 1️⃣ Get all restaurants */
router.get("/restaurants", async (req, res) => {
  try {
    const sortOrder = req.query.sortBy === "DESC" ? -1 : 1;

    const restaurants = await Restaurant.find(
      {},
      { restaurant_id: 1, cuisine: 1, name: 1, city: "$address.city" }
    ).sort({ restaurant_id: sortOrder });

    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* 2️⃣ Get restaurants by cuisine */
router.get("/restaurants/cuisine/:cuisine", async (req, res) => {
  try {
    const cuisine = req.params.cuisine;

    const restaurants = await Restaurant.find({ cuisine });
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* 3️⃣ Delicatessen but NOT Brooklyn */
router.get("/restaurants/Delicatessen", async (req, res) => {
  try {
    const restaurants = await Restaurant.find(
      {
        cuisine: "Delicatessen",
        "address.city": { $ne: "Brooklyn" }
      },
      { _id: 0, cuisine: 1, name: 1, "address.city": 1 }
    ).sort({ name: 1 });

    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
