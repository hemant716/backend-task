import express from "express";
import {createDPR,getDPR} from "../controllers/dprController.js";
import {authenticate} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/:projectId/dpr",authenticate,createDPR);

router.get("/:projectId/dpr",authenticate,getDPR);

export default router;
