// Load the styles used by the student table and its icons.
import "../styles/styles.css";
import "../styles/models.css";
import "../styles/font-awesome.min.css";

// Use the existing API service to request the student list.
import { getStudentList } from "../api/services/services.js";

// React state stores the students and the current request status.
import { useEffect, useState } from "react";

function Table() {
    // Keep the returned students in React state so React can render the rows.
    const [students, setStudents] = useState([]);

    // Track whether the initial request is still in progress.
    const [isLoading, setIsLoading] = useState(true);

    // Store a readable message if the request fails or returns unexpected data.
    const [error, setError] = useState("");

    // Run once when the table first appears on the page.
    useEffect(() => {
        // This flag prevents state updates if the component is removed
        // before the API request finishes.
        let isComponentMounted = true;

        // Define an async function because useEffect itself should not be async.
        async function loadStudents() {
            try {
                // Ask the service file to retrieve the students from the API.
                const studentList = await getStudentList();

                // The table expects the API response to be an array of students.
                if (!Array.isArray(studentList)) {
                    throw new Error(
                        "The student request did not return a list. Check the API response and URL constants."
                    );
                }

                // Save the response in state; React will render the table rows.
                if (isComponentMounted) {
                    setStudents(studentList);
                }
            } catch (requestError) {
                // Show the request error in the component instead of leaving
                // the table silently empty.
                if (isComponentMounted) {
                    setError(
                        requestError instanceof Error
                            ? requestError.message
                            : "An unknown error occurred while loading students."
                    );
                }
            } finally {
                // Stop showing the loading message after the request completes.
                if (isComponentMounted) {
                    setIsLoading(false);
                }
            }
        }

        // Start retrieving the student list.
        loadStudents();

        // Mark the component as removed if it unmounts before the request ends.
        return () => {
            isComponentMounted = false;
        };
    }, []);

    // Render the table and create one row for each student in React state.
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
                {/* Show a message while the student request is in progress. */}
                {isLoading && (
                    <tr>
                        <td colSpan="4">Loading students...</td>
                    </tr>
                )}

                {/* Show the API or URL error if the request could not complete. */}
                {!isLoading && error && (
                    <tr>
                        <td colSpan="4">Could not load students: {error}</td>
                    </tr>
                )}

                {/* Explain that the request worked but returned no student rows. */}
                {!isLoading && !error && students.length === 0 && (
                    <tr>
                        <td colSpan="4">No students were returned by the API.</td>
                    </tr>
                )}

                {/* Turn each student object into a row in the table. */}
                {!isLoading &&
                    !error &&
                    students.map((student) => (
                        <tr key={student.studentId}>
                            <td>{student.studentId}</td>
                            <td>{student.studentName}</td>
                            <td>{student.studentGradYear}</td>
                            {/* Action buttons can be connected after the rows load. */}
                            <td></td>
                        </tr>
                    ))}
            </tbody>
        </table>
    );
}

// Make the table available to App.jsx.
export default Table;
