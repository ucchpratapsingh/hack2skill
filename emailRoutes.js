const express = require("express");

const {
  analyzeEmail
} = require("../controllers/emailController");

const router = express.Router();

router.post("/analyze", analyzeEmail);

module.exports = router;