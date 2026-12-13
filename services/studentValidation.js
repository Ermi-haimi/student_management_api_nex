import CreateError from "./CreateError.js";
import {
  buildPatchUpdates,
  checkBodyType,
  checkInvalidFields,
  checkStudentFields,
  checkValidId,
} from "./studentService.js";

function checkNewInfo(req, res, next) {
  try {
    const newStudent = req.body;
    checkBodyType(newStudent);
    checkStudentFields(newStudent);
    checkInvalidFields(newStudent, [
      "name",
      "email",
      "age",
      "course",
      "gpa",
      "status",
    ]);
    next();
  } catch (err) {
    next(err);
  }
}

function checkPutInfo(req, res, next) {
  try {
    const newInfo = req.body;
    checkBodyType(newInfo);
    checkStudentFields(newInfo);
    checkInvalidFields(newInfo, [
      "name",
      "email",
      "age",
      "course",
      "gpa",
      "status",
    ]);
    checkValidId(req.params.id);
    next();
  } catch (err) {
    next(err);
  }
}

function checkPatchInfo(req, res, next) {
  try {
    const newInfo = req.body;
    checkBodyType(newInfo);
    checkInvalidFields(newInfo, [
      "name",
      "email",
      "age",
      "course",
      "gpa",
      "status",
    ]);

    checkValidId(req.params.id);
    req.patchedInfo = buildPatchUpdates(newInfo);

    next();
  } catch (err) {
    next(err);
  }
}

function searchValidation(req, res, next) {
  const searchTerms = req.query;
  if (Object.keys(searchTerms).length === 0) {
    return next(new CreateError("search query must not be empty", 400));
  }

  if (Object.keys(searchTerms).length > 1) {
    return next(new CreateError("search term must be only one trem", 400));
  }

  const allowedSearchTerms = ["name", "email"];
  const key = Object.keys(searchTerms)[0];
  const term = searchTerms[key];

  if (!allowedSearchTerms.includes(key)) {
    return next(
      new CreateError("search term should be either name or email", 400),
    );
  }

  if (Object.hasOwn(searchTerms, key)) {
    if (
      typeof searchTerms[key] !== "string" ||
      searchTerms[key].trim() === ""
    ) {
      return next(
        new CreateError("search term should be non empty string", 400),
      );
    }
    req.validatedQuery = {
      field: key,
      term: term,
    };
  }
  next();
}

function filterValidation(req, res, next) {
  const filterBody = req.query;
  const filters = {};
  const allowedFilters = ["course", "status", "minGpa"];

  const result = Object.keys(filterBody).some(
    (key) => !allowedFilters.includes(key),
  );

  if (result) {
    return next(
      new CreateError(
        "only course, status and gpa filer terms are allowed",
        400,
      ),
    );
  }

  if (Object.hasOwn(filterBody, "course")) {
    let courseName = filterBody.course;
    if (typeof courseName !== "string" || courseName.trim() === "") {
      return next(
        new CreateError("course filtering should be non empty string", 400),
      );
    }
    filters.course = courseName.trim().toLowerCase();
  }
  if (Object.hasOwn(filterBody, "status")) {
    let status = filterBody.status;
    if (typeof status !== "string" || status.trim() === "") {
      return next(
        new CreateError("status filtering should be non empty string", 400),
      );
    } else if (
      status.trim().toLowerCase() !== "active" &&
      status.trim().toLowerCase() !== "inactive"
    ) {
      return next(new CreateError("status must be active or inactive", 400));
    }
    filters.status = status.trim().toLowerCase();
  }
  if (Object.hasOwn(filterBody, "minGpa")) {
    let gpa = Number(filterBody.minGpa);
    if (!Number.isFinite(gpa) || gpa < 0 || gpa > 4) {
      return next(
        new CreateError(
          "minimum gpa filering must be a number between 0 and 4",
          400,
        ),
      );
    }
    filters.minGpa = gpa;
  }

  req.filterValues = { ...filters };

  next();
}

export {
  checkNewInfo,
  checkPutInfo,
  checkPatchInfo,
  searchValidation,
  filterValidation,
};
