import express from "express";
import authorize from "../middlewares/auth.middleware.js"
import { generatePlan } from "../controllers/ai.controller.js";

const aiRoute = express.Router();

aiRoute.post("/generate-plan", authorize, generatePlan)