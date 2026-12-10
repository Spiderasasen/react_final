// const port=9004
// const domain ="http://localhost:"+port;
const domain = "http://chronos.cs.elon.edu/ddiaz11/api";

const studentPath = "student";
const studentsPath = "students";

export const getStudentsURL = domain + "/" + studentsPath;
const baseStudentURL = domain + "/" + studentPath;
const getStudentURL = baseStudentURL;
const createStudentURL = baseStudentURL;
const deleteStudentURL = baseStudentURL;
const editStudentURL = baseStudentURL;


