import {
  checkValidId,
  updateStudent,
  getStudentByIdService,
  createStudent,
  buildPatchUpdates,
  deleteStudentService,
  searchStudentsService,
  filterStudentsService,
  getStudentStats,
  patchStudent,
} from "../services/studentService.js";

async function getStudentById(req, res, next) {
  checkValidId(req.params.id);
  const student = await getStudentByIdService(Number(req.params.id));
  res.status(200).json({
    success: true,
    data: student,
  });
}

async function addStudent(req, res) {
  const student = await createStudent(req.body);

  res.status(201).json({
    success: true,
    data: student,
  });
}

async function changeStudent(req, res) {
  const id = Number(req.params.id);
  checkValidId(id);
  const student = await updateStudent(req.body, Number(req.params.id));

  res.status(200).json({
    success: true,
    data: student,
  });
}

async function updatePatchStudent(req, res) {
  const id = Number(req.params.id);

  checkValidId(id);

  const updates = buildPatchUpdates(req.body);
  const student = await patchStudent(id, updates);

  res.status(200).json({
    success: true,
    data: student,
  });
}

async function deleteStudent(req, res, next) {
  const studId = Number(req.params.id);

  checkValidId(studId);

  await deleteStudentService(studId);

  res.status(200).json({
    success: true,
    message: "student deleted successfully",
  });
}

async function searchStudent(req, res) {
  const key = req.validatedQuery.field;
  const term = req.validatedQuery.term;
  const result = await searchStudentsService(key, term);

  res.status(200).json({
    success: true,
    count: result.length,
    data: result,
  });
}

async function showStat(req, res) {
  const stats = await getStudentStats();

  res.status(200).json({
    success: true,
    data: stats,
  });
}

async function filterStudent(req, res) {
  const result = await filterStudentsService(req.filterValues);

  res.status(200).json({
    success: true,
    count: result.length,
    data: result,
  });
}

export {
  addStudent,
  getStudentById,
  changeStudent,
  updatePatchStudent,
  deleteStudent,
  searchStudent,
  showStat,
  filterStudent,
};
