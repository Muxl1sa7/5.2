const express = require("express");
const authorization = require("../middleware/authorization");
const role = require("../middleware/role");
const {
  getAllCategories,
  addCategory,
} = require("../controller/category.controller");

const router = express.Router();

router.get("/category", getAllCategories);
router.post("/category", authorization, role(["superadmin"]), addCategory);

module.exports = router;
