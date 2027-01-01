import express from "express";
import { getDbHealth } from "../controllers/healthController.js";

const router = express.Router();

router.get("/db", getDbHealth);

export default router;
