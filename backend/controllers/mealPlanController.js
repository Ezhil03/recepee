const MealPlan = require("../models/MealPlan");

exports.createMealPlan = async (req, res) => {
  try {
    const {
      day,
      breakfast,
      lunch,
      dinner,
    } = req.body;

    const existing = await MealPlan.findOne({
      user: req.userId,
      day,
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message:
          "Meal plan already exists for this day",
      });
    }

    const mealPlan = await MealPlan.create({
      user: req.userId,
      day,
      breakfast: breakfast || null,
      lunch: lunch || null,
      dinner: dinner || null,
    });

    res.status(201).json({
      success: true,
      message: "Meal plan created",
      mealPlan,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getMealPlans = async (req, res) => {
  try {
    const plans = await MealPlan.find({
      user: req.userId,
    })
      .populate("breakfast")
      .populate("lunch")
      .populate("dinner");

    res.json(plans);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteMealPlan = async (req, res) => {
  try {
    await MealPlan.findOneAndDelete({
      _id: req.params.id,
      user: req.userId,
    });

    res.json({
      success: true,
      message: "Meal plan deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};