import express from "express"
import { getMealPlan, getRandomMeal, addMeal, clearPlan, updateDatetoToday } from "../controllers/mealsController.js"
const router = express.Router()

router.get("/list", getMealPlan)
router.get("/", getRandomMeal)
router.post("/", addMeal)
router.post("/:id", updateDatetoToday)
router.delete("/list", clearPlan)

export default router