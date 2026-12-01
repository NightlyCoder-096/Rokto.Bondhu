require("dotenv").config();
const express = require("express");
const cors = require("cors");
const donorRoutes = require("./routes/donors");
const adminRoutes = require("./routes/admin");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("Rokto.Bondhu API is running..."));

app.use("/api/donors", donorRoutes);
app.use("/api/admin", adminRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
