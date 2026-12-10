import {getStudentsURL} from "../constents/urlConstents.js";

function buildFetchOptions(method,bodyObject) {
    let fetchOptions = {};
    fetchOptions.method = method.toLowerCase();
    if (fetchOptions.method == 'post' || fetchOptions.method == 'put') {
        fetchOptions.body = JSON.stringify(bodyObject);
        fetchOptions.headers = {"Content-Type":"application/json"};
    }
    return fetchOptions;
}
async function makeAPICall(url,method,idParam,bodyObject) {
    let fetchOptions = buildFetchOptions(method,bodyObject);
    if (idParam && idParam != null) {
        url += "/"+idParam;
    }
    let apiResponse = await fetch(url,fetchOptions);
    if (apiResponse.status != 200) return undefined;
    let apiResponseJSON = await apiResponse.json();
    return apiResponseJSON;
}


export async function getStudentList() {
    let studentList = await makeAPICall(getStudentsURL,"get");
    return studentList;
}

export async function loadStudents() {
    let studentList = await getStudentList();
    console.log(studentList);
    populateStudents(studentList);
}

export async function getStudent(studentId) {
    let student = await makeAPICall(getStudentURL,"get",studentId);
    return student;
}

export async function addStudent(studentName,studentGradYear) {
    let newStudent = new Student(-1,studentName,studentGradYear);
    let studentResponse = await makeAPICall(createStudentURL,"post",undefined,newStudent);
    if (studentResponse) {
        loadStudents();
        hideStudentPopup();
    }
}

export async function editStudent(studentId,studentName,studentGradYear) {
    let editStudent = new Student(studentId,studentName,studentGradYear);
    let studentResponse = await makeAPICall(editStudentURL,"put",studentId,editStudent);
    if (studentResponse) {
        loadStudents();
        hideStudentPopup();
    }
}

export async function deleteStudent(studentId) {
    let deleteResponse = await makeAPICall(deleteStudentURL,"delete",studentId);
    if (deleteResponse) {
        removeStudent(studentId);
    }
}