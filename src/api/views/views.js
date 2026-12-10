//Student Table Functions
function addTableCell(rowElement,cellNum,cellValue,className) {
    let newCell = rowElement.insertCell(cellNum);
    newCell.innerHTML = cellValue;
    if (className) {
        newCell.setAttribute("class",className);
    }
}

export function populateStudents(studentList) {
    let studentTableBody = document.getElementById("studentTableBody");
    console.log(studentTableBody);
    studentTableBody.innerHTML="";
    for (student of studentList) {
        console.log(student);
        let newRow = studentTableBody.insertRow(-1);
        newRow.setAttribute("id","student"+student.studentId);
        addTableCell(newRow,0,student.studentId);
        addTableCell(newRow,1,student.studentName);
        addTableCell(newRow,2,student.studentGradYear);
        addTableCell(newRow,3,'<button id="editButton" onClick="showStudentPopup('+ student.studentId +')"><i class="fas fa-pencil-alt"></i></button><button id="deleteButton" onClick="deleteStudent('+student.studentId+')"><i class="fa fa-trash"></i></button>',"actionItems");

    }
}

export function submitStudent() {
    const formInputs = document.getElementById("studentForm").elements;
    const studentId = formInputs["studentId"].value;
    const studentName = formInputs["studentName"].value;
    const studentGradYear = formInputs["studentGradYear"].value;
    if (studentId) {
        editStudent(studentId,studentName,studentGradYear);
    } else {
        addStudent(studentName,studentGradYear);
    }

}

//Student Model
export function showStudentPopup(studentId) {

    const modal = document.querySelector(".modal");
    const overlay = document.querySelector(".overlay");

    if (studentId) {
        setEditStudent(studentId);
    } else {
        setNewStudent();
    }
    modal.classList.remove('hidden');
    overlay.classList.remove('hidden');

}

export async function setEditStudent(studentId) {
    let popupTitle = document.getElementById("popupTitle");
    popupTitle.innerHTML="Edit Student";
    let student = await getStudent(studentId);
    mapStudent(student);
}

export function setNewStudent() {
    let popupTitle = document.getElementById("popupTitle");
    popupTitle.innerHTML="Create Student";
    let studentId =  document.getElementById("studentId");
    studentId.value = "";

    let studentName =  document.getElementById("studentName");
    studentName.value = "";

    let studentGradYear =  document.getElementById("studentGradYear");
    studentGradYear.value = "";
}

export function mapStudent(student) {
    let studentId =  document.getElementById("studentId");
    studentId.value = student.studentId;

    let studentName =  document.getElementById("studentName");
    studentName.value = student.studentName;

    let studentGradYear =  document.getElementById("studentGradYear");
    studentGradYear.value = student.studentGradYear;
}

export function hideStudentPopup() {
    const modal = document.querySelector(".modal");
    const overlay = document.querySelector(".overlay");

    modal.classList.add('hidden');
    overlay.classList.add('hidden');
}

export function removeStudent(studentId) {
    let studentRow = document.getElementById("student"+studentId);
    studentRow.remove();
}

