//styles
import "../styles/styles.css"
import "../styles/models.css"
import "../styles/font-awesome.min.css"
import {populateStudents} from "../api/views/views.js";
import {getStudentList} from "../api/services/services.js";
import {useState, useEffect} from "react";
import {getStudentsURL} from "../api/constents/urlConstents.js";

function Table(){
    //getting the main list
    const [students, setStudents] = useState([])

    useEffect(() => {
        getStudentList().then(data => {
            console.log("API Response: ",data);
            setStudents(data);
        });
        console.log("Seeing what we got: ",students);
        // populateStudents(students);
    }, []);

    return (
        <table id="studentTable">
            <thead id="studentTableHeader">
                <tr>
                    <th>Student ID</th>
                    <th>Student Name</th>
                    <th>Graduation Year</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody id="studentTableBody">
                {students.map((student) => (
                    <tr key={student.studentId}>
                        <td>{student.studentId}</td>
                        <td>{student.studentName}</td>
                        <td>{student.studentGradYear}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}
export default Table