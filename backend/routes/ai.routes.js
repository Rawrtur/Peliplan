import express from "express";
import { authorize } from "../middlewares/auth.middleware.js";
import { generatePlan } from "../controllers/ai.controller.js";

const aiRouter = express.Router();

aiRouter.post("/generate-plan", authorize, generatePlan)

export default aiRouter;