const express = require("express");
require("./db/mongo");

const bikeRoutes = require("./routes/bikes");
const orderRoutes = require("./routes/orders");

const app = express();
app.use(express.json());

app.use("/bikes", bikeRoutes);
app.use("/orders", orderRoutes);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
