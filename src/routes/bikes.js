// API XEM DANH SÁCH XE (DÙNG MONGO + REDIS)
const express = require("express");
const Bike = require("../models/Bike");
const redis = require("../db/redis");

const router = express.Router();

router.get("/", async (req, res) => {
  const cached = await redis.get("bikes"); 
  if (cached) {
    return res.json(JSON.parse(cached));
  }

  const bikes = await Bike.find({ status: "AVAILABLE" });
  await redis.set("bikes", JSON.stringify(bikes), { EX: 60 });

  res.json(bikes);
});

module.exports = router;
// Xuất ra router cho danh sách xe đạp?