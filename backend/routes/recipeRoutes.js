const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const upload = require("../middleware/upload");

const recipeController = require("../controllers/recipeController");

router.post(
  "/",
  auth,
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "video", maxCount: 1 }
  ]),
  recipeController.createRecipe
);

router.get("/", recipeController.getRecipes);
router.get("/:id", recipeController.getRecipe);

router.put(
  "/:id",
  auth,
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "video", maxCount: 1 }
  ]),
  recipeController.updateRecipe
);

router.delete("/:id", auth, recipeController.deleteRecipe);

router.post("/:id/rate", auth, recipeController.rateRecipe);
router.post("/:id/comment", auth, recipeController.commentRecipe);
router.post("/:id/like", auth, recipeController.likeRecipe);

module.exports = router;