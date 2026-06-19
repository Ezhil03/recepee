const mongoose = require("mongoose");

const MealPlanSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    day: {
      type: String,
      required: true,
      enum: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
    },

    breakfast: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Recipe",
      default: null,
    },

    lunch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Recipe",
      default: null,
    },

    dinner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Recipe",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate meal plans for same day
MealPlanSchema.index(
  { user: 1, day: 1 },
  { unique: true }
);

module.exports = mongoose.model(
  "MealPlan",
  MealPlanSchema
);