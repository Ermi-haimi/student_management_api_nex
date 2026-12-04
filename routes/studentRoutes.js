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

const studentRouter = express.Router();

studentRouter.get("/", filterValidation, filterStudent);

studentRouter.get("/search", searchValidation, searchStudent);

studentRouter.get("/stats", showStat);

studentRouter.get("/:id", getStudentById);

studentRouter.post("/", checkNewInfo, addStudent);

studentRouter.put("/:id", checkPutInfo, changeStudent);

studentRouter.patch("/:id", checkPatchInfo, updatePatchStudent);

studentRouter.delete("/:id", deleteStudent);

export default studentRouter;
