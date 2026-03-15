const express = require("express");
const router = express.Router();

// ホームページ（パスなし）
router.get("", (req, res) => {
  res.render("index");
});

module.exports = router;
