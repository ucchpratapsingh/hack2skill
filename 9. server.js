require("dotenv").config();

const express = require("express");
const cors = require("cors");

const emailRoutes = require("./routes/emailRoutes");

const app = express();

app.use(cors());
app.use(express.json({ limit: "2mb" }));

app.use("/api/email", emailRoutes);

app.get("/", (req, res) => {
  res.json({
    name: "MailMind AI",
    status: "running"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`AI Email Assistant running on port ${PORT}`);
});