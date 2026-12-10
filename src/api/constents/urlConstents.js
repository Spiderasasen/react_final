// Set this to the API host used by your project.
const domain = "http://chronos.cs.elon.edu/ddiaz11/api";

// Keep the endpoint path names in one place so services.js can import them.
const studentPath = "student";
const studentsPath = "students";

// Export each URL because ES modules do not share variables automatically.
export const getStudentsURL = domain + "/" + studentsPath;
export const getStudentURL = domain + "/" + studentPath;
export const createStudentURL = domain + "/" + studentPath;
export const deleteStudentURL = domain + "/" + studentPath;
export const editStudentURL = domain + "/" + studentPath;
