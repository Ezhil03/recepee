const Recipe = require("../models/Recipe");
const User = require("../models/User");

exports.createRecipe = async (req, res) => {
  try {
    const image =
      req.files?.image?.[0]?.filename || "";

    const video =
      req.files?.video?.[0]?.filename || "";

    const recipe = await Recipe.create({
      ...req.body,
      image,
      video,
      createdBy: req.userId,
    });

    res.status(201).json({
      success: true,
      message: "Recipe created",
      recipe,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getRecipes = async (req, res) => {
  try {
    const {
      search,
      cuisine,
      dietaryPreference,
      mealType,
    } = req.query;

    const filter = {};

    if (search) {
      filter.title = {
        $regex: search,
        $options: "i",
      };
    }

    if (cuisine) filter.cuisine = cuisine;
    if (dietaryPreference)
      filter.dietaryPreference =
        dietaryPreference;
    if (mealType) filter.mealType = mealType;

    const recipes = await Recipe.find(filter)
      .populate("createdBy", "name")
      .sort({ createdAt: -1 });

    res.json(recipes);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(
      req.params.id
    ).populate("createdBy", "name email");

    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: "Recipe not found",
      });
    }

    res.json(recipe);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(
      req.params.id
    );

    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: "Recipe not found",
      });
    }

    if (
      recipe.createdBy.toString() !==
      req.userId
    ) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const updated =
      await Recipe.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(updated);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(
      req.params.id
    );

    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: "Recipe not found",
      });
    }

    if (
      recipe.createdBy.toString() !==
      req.userId
    ) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    await Recipe.findByIdAndDelete(
      req.params.id
    );

    res.json({
      success: true,
      message: "Recipe deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};