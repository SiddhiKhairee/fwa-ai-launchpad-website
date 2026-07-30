import { Router } from "express";
import { createSignup } from "../controllers/signupController.js";

const router = Router();

// POST /api/signup - register interest for the October cohort
router.post("/", createSignup);

export default router;
