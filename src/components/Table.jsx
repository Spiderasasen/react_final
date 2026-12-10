// Load the styles used by the student table and its icons.
import "../styles/styles.css";
import "../styles/models.css";
import "../styles/font-awesome.min.css";
import "../styles/all.min.css";

function Table({ students, isLoading, error, onEdit, onDelete }) {
    // This component displays the values supplied by App.jsx.
    // App owns the list so it can refresh the table after a form save.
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
                {/* Show a message while App.jsx is loading the student list. */}
                {isLoading && (
                    <tr>
                        <td colSpan="4">Loading students...</td>
                    </tr>
                )}

                {/* Show any error raised by the API request. */}
                {!isLoading && error && (
                    <tr>
                        <td colSpan="4">Could not load students: {error}</td>
                    </tr>
                )}

                {/* Show an empty-state message when the API returns an empty list. */}
                {!isLoading && !error && students.length === 0 && (
                    <tr>
                        <td colSpan="4">No students were returned by the API.</td>
                    </tr>
                )}

                {/* Render each student as a row from React state. */}
                {!isLoading &&
                    !error &&
                    students.map((student) => (
                        <tr key={student.studentId}>
                            <td>{student.studentId}</td>
                            <td>{student.studentName}</td>
                            <td>{student.studentGradYear}</td>
                            {/* Edit and delete buttons can be connected here later. */}
                            <td className="actionItems">
                                <button
                                    className="editButton"
                                    type="button"
                                    onClick={() => onEdit(student)}
                                    aria-label={`Edit ${student.studentName}'s details.`}
                                >
                                    <i className="fas fa-pencil-alt">E</i>
                                </button>

                                <button
                                    className="deleteButton"
                                    type="button"
                                    onClick={() => onDelete(student.studentId)}
                                    aria-label={`Delete ${student.studentName}.`}
                                >
                                    <i className="fa fa-trash">D</i>
                                </button>
                            </td>
                        </tr>
                    ))}
            </tbody>
        </table>
    );
}

export default Table;
