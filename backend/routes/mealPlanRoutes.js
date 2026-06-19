const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const mealPlanController = require("../controllers/mealPlanController");

router.post("/", auth, mealPlanController.createMealPlan);
router.get("/", auth, mealPlanController.getMealPlans);
router.delete("/:id", auth, mealPlanController.deleteMealPlan);

module.exports = router;