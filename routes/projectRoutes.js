import express from "express";
import {
createProject,
getProjects,
getProject,
updateProject,
deleteProject
} from "../controllers/projectController.js";

import {authenticate} from "../middleware/authMiddleware.js";
import {authorize} from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/",authenticate,authorize("admin","manager"),createProject);

router.get("/",authenticate,getProjects);

router.get("/:id",authenticate,getProject);

router.put("/:id",authenticate,authorize("admin","manager"),updateProject);

router.delete("/:id",authenticate,authorize("admin"),deleteProject);

export default router;
