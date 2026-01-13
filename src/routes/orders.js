// API TẠO ĐƠN MUA (DÙNG POSTGRES)
const express = require("express");
const pool = require("../db/postgres");

const router = express.Router();

router.post("/", async (req, res) => {
  const { buyer_id, seller_id, listing_id, amount } = req.body;

  await pool.query(
    "INSERT INTO orders(buyer_id, seller_id, listing_id, amount, status) VALUES ($1,$2,$3,$4,'PAID')",
    [buyer_id, seller_id, listing_id, amount]
  );

  res.json({ message: "Order created successfully" });
});

module.exports = router;
