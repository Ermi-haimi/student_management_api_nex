import express from "express";
import {
  addStudent,
  changeStudent,
  deleteStudent,
  filterStudent,
  getStudentById,
  searchStudent,
  showStat,
  updatePatchStudent,
} from "../controllers/studentController.js";
import {
  checkNewInfo,
  checkPatchInfo,
  checkPutInfo,
  filterValidation,
  searchValidation,
} from "../services/studentValidation.js";
import authorizeRole from "../middleware/authorizeRole.js";
import { jwtAuth } from "../middleware/authMiddleware.js";

const studentRouter = express.Router();
studentRouter.use(jwtAuth);

studentRouter.get("/", filterValidation, filterStudent);

studentRouter.get("/search", searchValidation, searchStudent);

studentRouter.get("/stats", authorizeRole(["admin"]), showStat);

studentRouter.get("/:id", getStudentById);

studentRouter.post("/", authorizeRole(["admin"]), checkNewInfo, addStudent);

studentRouter.put(
  "/:id",
  authorizeRole(["admin"]),
  checkPutInfo,
  changeStudent,
);

studentRouter.patch(
  "/:id",
  authorizeRole(["admin"]),
  checkPatchInfo,
  updatePatchStudent,
);

studentRouter.delete("/:id", authorizeRole(["admin"]), deleteStudent);

export default studentRouter;
