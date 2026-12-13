import CreateError from "./CreateError.js";
import prisma from "../config/prisma.js";

function checkBodyType(body) {
  if (typeof body !== "object" || Array.isArray(body) || body === null) {
    throw new CreateError("Request body must be a student object", 400);
  }
  return true;
}

function checkValidId(id) {
  const studId = Number(id);

  if (!Number.isInteger(studId) || studId <= 0) {
    throw new CreateError("an id must be positive integer number", 400);
  }
}
function checkStudentFields(newStudent) {
  if (
    !Object.hasOwn(newStudent, "name") ||
    !Object.hasOwn(newStudent, "email") ||
    !Object.hasOwn(newStudent, "course") ||
    !Object.hasOwn(newStudent, "age") ||
    !Object.hasOwn(newStudent, "gpa") ||
    !Object.hasOwn(newStudent, "status")
  ) {
    throw new CreateError("all fields must be filled,missing value", 400);
  }
  const age = Number(newStudent.age);
  const gpa = Number(newStudent.gpa);
  if (
    typeof newStudent.name !== "string" ||
    newStudent.name.trim() === "" ||
    typeof newStudent.email !== "string" ||
    newStudent.email.trim() === "" ||
    typeof newStudent.course !== "string" ||
    newStudent.course.trim() === "" ||
    typeof newStudent.status !== "string" ||
    newStudent.status.trim() === ""
  ) {
    throw new CreateError(
      "Name, email, course and status must be non-empty strings",
      400,
    );
  } else if (!Number.isFinite(gpa) || gpa > 4 || gpa < 0) {
    throw new CreateError("GPA should be a number between one and four", 400);
  } else if (!Number.isInteger(age) || age < 16) {
    throw new CreateError(
      "age should be a positive number greater than 16",
      400,
    );
  } else if (
    newStudent.status.trim().toLowerCase() !== "active" &&
    newStudent.status.trim().toLowerCase() !== "inactive"
  ) {
    throw new CreateError("status must be either active or inavtive", 400);
  }
  return true;
}

function checkInvalidFields(product, allowedFields) {
  const invalidFields = Object.keys(product).filter(
    (key) => !allowedFields.includes(key),
  );

  if (invalidFields.length > 0) {
    throw new CreateError(`invalid fields: ${invalidFields.join(", ")}`, 400);
  }
  return true;
}

async function getStudentStats() {
  const studentsCount = await prisma.student.count();

  const result = await prisma.student.aggregate({
    _avg: {
      gpa: true,
    },
  });

  return {
    studentsCount,
    averageGpa: result._avg.gpa ?? 0,
  };
}

async function filterStudentsService(filter) {
  const where = {};

  if (Object.hasOwn(filter, "course")) {
    where.course = {
      equals: filter.course,
      mode: "insensitive",
    };
  }

  if (Object.hasOwn(filter, "status")) {
    where.status = {
      equals: filter.status,
      mode: "insensitive",
    };
  }

  if (Object.hasOwn(filter, "minGpa")) {
    where.gpa = {
      gte: filter.minGpa,
    };
  }

  return await prisma.student.findMany({
    where,
  });
}

async function getStudentByIdService(studentId) {
  const student = await prisma.student.findUnique({
    where: { id: studentId },
  });
  if (!student) {
    throw new CreateError("Student Not Found", 404);
  }
  return student;
}

async function createStudent(newStudent) {
  return await prisma.student.create({
    data: {
      name: newStudent.name.trim(),
      email: newStudent.email.trim().toLowerCase(),
      age: Number(newStudent.age),
      course: newStudent.course.trim(),
      gpa: Number(newStudent.gpa),
      status: newStudent.status.trim(),
    },
  });
}

async function updateStudent(newInfo, studentId) {
  const updates = {
    name: newInfo.name.trim(),
    email: newInfo.email.trim().toLowerCase(),
    age: Number(newInfo.age),
    course: newInfo.course.trim(),
    gpa: Number(newInfo.gpa),
    status: newInfo.status.trim(),
  };
  const student = await prisma.student.update({
    where: { id: studentId },
    data: updates,
  });
  return student;
}

function buildPatchUpdates(newInfo) {
  checkBodyType(newInfo);
  checkInvalidFields(newInfo, [
    "name",
    "email",
    "course",
    "age",
    "gpa",
    "status",
  ]);
  if (Object.keys(newInfo).length === 0) {
    throw new CreateError("patch body cannot be empty", 400);
  }
  let updates = {};

  if (Object.hasOwn(newInfo, "name")) {
    if (typeof newInfo.name !== "string" || newInfo.name.trim() === "") {
      throw new CreateError("name cannot be empty", 400);
    }
    updates.name = newInfo.name.trim();
  }

  if (Object.hasOwn(newInfo, "email")) {
    if (typeof newInfo.email !== "string" || newInfo.email.trim() === "") {
      throw new CreateError("email cannot be empty", 400);
    }
    updates.email = newInfo.email.trim().toLowerCase();
  }

  if (Object.hasOwn(newInfo, "course")) {
    if (typeof newInfo.course !== "string" || newInfo.course.trim() === "") {
      throw new CreateError("course cannot be empty", 400);
    }
    updates.course = newInfo.course.trim();
  }

  if (Object.hasOwn(newInfo, "age")) {
    const age = Number(newInfo.age);
    if (!Number.isInteger(age) || age < 16) {
      throw new CreateError(
        "a student must be integer of at least 16 years old",
        400,
      );
    }
    updates.age = age;
  }
  if (Object.hasOwn(newInfo, "gpa")) {
    const gpa = Number(newInfo.gpa);
    if (!Number.isFinite(gpa) || gpa > 4 || gpa < 0) {
      throw new CreateError("GPA should be a number between one and four", 400);
    }
    updates.gpa = gpa;
  }

  if (Object.hasOwn(newInfo, "status")) {
    if (typeof newInfo.status !== "string" || newInfo.status.trim() === "") {
      throw new CreateError("status cannot be empty", 400);
    } else if (
      newInfo.status.trim().toLowerCase() !== "active" &&
      newInfo.status.trim().toLowerCase() !== "inactive"
    ) {
      throw new CreateError("staus musst be either active or inavtive", 400);
    }
    updates.status = newInfo.status.trim();
  }

  return updates;
}

async function patchStudent(studentId, updates) {
  const student = await prisma.student.update({
    where: { id: studentId },
    data: updates,
  });
  return student;
}

async function deleteStudentService(studentId) {
  return await prisma.student.delete({
    where: { id: studentId },
  });
}

async function searchStudentsService(field, term) {
  return await prisma.student.findMany({
    where: {
      [field]: {
        contains: term,
        mode: "insensitive",
      },
    },
  });
}

export {
  getStudentByIdService,
  createStudent,
  updateStudent,
  patchStudent,
  buildPatchUpdates,
  checkBodyType,
  checkValidId,
  deleteStudentService,
  searchStudentsService,
  filterStudentsService,
  getStudentStats,
  checkStudentFields,
  checkInvalidFields,
};
