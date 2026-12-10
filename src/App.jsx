// Load the app-wide styles once at the top level.
import "./styles/styles.css";
import "./styles/models.css";
import "./styles/all.min.css";

// Import the API call that loads all students and the React components.
import { useCallback, useEffect, useState } from "react";
import { getStudentList } from "./api/services/services.js";
import Section from "./components/Section.jsx";
import Table from "./components/Table.jsx";
import {deleteStudent} from "./api/services/services.js";

function App() {
    // Keep the student list here so both the table and form can use it.
    const [students, setStudents] = useState([]);

    // Track the table's loading and error messages.
    const [isLoading, setIsLoading] = useState(true);
    const [studentListError, setStudentListError] = useState("");

    // Track whether the form is open and which student is being edited.
    const [isSectionOpen, setIsSectionOpen] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState(null);

    // Fetch the list and update the shared React state.
    const loadStudents = useCallback(async () => {
        setIsLoading(true);
        setStudentListError("");

        try {
            const studentList = await getStudentList();

            // The table needs an array so it can render one row per student.
            if (!Array.isArray(studentList)) {
                throw new Error("The API response was not a student list.");
            }

            setStudents(studentList);
        } catch (requestError) {
            // Keep the table's request error visible instead of failing silently.
            setStudentListError(
                requestError instanceof Error
                    ? requestError.message
                    : "An unknown error occurred while loading students."
            );
            setStudents([]);
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Load the students when the app first appears.
    useEffect(() => {
        loadStudents();
    }, [loadStudents]);

    // Prepare the form for creating a new student.
    function openCreateForm() {
        setSelectedStudent(null);
        setIsSectionOpen(true);
    }

    // Close the form and clear the student selected for editing.
    function closeSection() {
        setIsSectionOpen(false);
        setSelectedStudent(null);
    }

    //edits the details of the student
    function openEditForm(student) {
        setSelectedStudent(student);
        setIsSectionOpen(true);
    }

    //this delates the student from the api
    async function handelDeleteStudent(studentId) {
        try{
            await deleteStudent(studentId);
            await loadStudents();
        }
        catch(requestError){
            setStudentListError(requestError.message);
        }
    }

    return (
        <>
            <header>
                <h1>Students</h1>
            </header>

            <main>
                {/* Pass the app's student state into the React-rendered table. */}
                <Table
                    students={students}
                    isLoading={isLoading}
                    error={studentListError}
                    onEdit={openEditForm}
                    onDelete={handelDeleteStudent}
                />

                <div className="actionBar">
                    {/* Open the form in create mode when this button is clicked. */}
                    <button
                        className="btn btn-open"
                        type="button"
                        onClick={openCreateForm}
                    >
                        + Create Student
                    </button>
                </div>
            </main>

            {/* The form receives the selected student and refresh callback. */}
            <Section
                isOpen={isSectionOpen}
                student={selectedStudent}
                onClose={closeSection}
                onSaved={loadStudents}
            />

            {/* Show the dimmed page overlay only while the form is open. */}
            <div
                className={isSectionOpen ? "overlay" : "overlay hidden"}
                onClick={closeSection}
            />
        </>
    );
}

export default App;
