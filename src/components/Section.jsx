// Load the styles used by the modal form.
import "../styles/styles.css";
import "../styles/models.css";
import "../styles/font-awesome.min.css";

// Use the API service for fetching, creating, and editing students.
import { addStudent, editStudent, getStudent } from "../api/services/services.js";

// React state stores the form values and request status.
import { useEffect, useState } from "react";

function Section({ isOpen, student, onClose, onSaved }) {
    // Keep each form field in React state instead of reading it from the DOM.
    const [studentName, setStudentName] = useState("");
    const [studentGradYear, setStudentGradYear] = useState("");

    // Track form submission and edit-record loading separately.
    const [isSaving, setIsSaving] = useState(false);
    const [isLoadingStudent, setIsLoadingStudent] = useState(false);

    // Display API errors next to the form.
    const [error, setError] = useState("");

    // When opened for a new student, clear the fields.
    // When opened for editing, retrieve that student's current values by ID.
    useEffect(() => {
        let isComponentMounted = true;

        async function prepareForm() {
            setError("");

            if (!isOpen || !student) {
                setStudentName("");
                setStudentGradYear("");
                setIsLoadingStudent(false);
                return;
            }

            setIsLoadingStudent(true);

            try {
                // This mirrors the original DOM version's getStudent call.
                const studentFromAPI = await getStudent(student.studentId);

                if (!studentFromAPI) {
                    throw new Error("The API did not return that student.");
                }

                // Fill the controlled form fields with the fetched student data.
                if (isComponentMounted) {
                    setStudentName(studentFromAPI.studentName ?? "");
                    setStudentGradYear(
                        studentFromAPI.studentGradYear?.toString() ?? ""
                    );
                }
            } catch (requestError) {
                // Leave an explanation in the form if the edit lookup fails.
                if (isComponentMounted) {
                    setError(
                        requestError instanceof Error
                            ? requestError.message
                            : "An unknown error occurred while loading the student."
                    );
                }
            } finally {
                if (isComponentMounted) {
                    setIsLoadingStudent(false);
                }
            }
        }

        prepareForm();

        // Avoid updating form state if it closes before the lookup completes.
        return () => {
            isComponentMounted = false;
        };
    }, [isOpen, student]);

    // Submit either a create request or an edit request, based on the selected student.
    async function handleSubmit(event) {
        event.preventDefault();
        setIsSaving(true);
        setError("");

        try {
            if (student) {
                // Existing student: send a PUT request through the API service.
                await editStudent(
                    student.studentId,
                    studentName,
                    studentGradYear
                );
            } else {
                // New student: send a POST request through the API service.
                await addStudent(studentName, studentGradYear);
            }

            // Reload the shared list so the table reflects the saved change.
            await onSaved();

            // Close the form after the API call succeeds.
            onClose();
        } catch (requestError) {
            // Keep the form open and display the API error if saving fails.
            setError(
                requestError instanceof Error
                    ? requestError.message
                    : "An unknown error occurred while saving the student."
            );
        } finally {
            setIsSaving(false);
        }
    }

    // Use the same modal markup whether hidden or visible.
    const modalClassName = isOpen ? "modal" : "modal hidden";

    return (
        <section id="newStudentPopup" className={modalClassName}>
            <div className="flex">
                {/* The title changes to match create or edit mode. */}
                <h2 id="popupTitle">
                    {student ? "Edit Student" : "Add a Student"}
                </h2>

                {/* Close the modal through React state, not DOM class changes. */}
                <button
                    className="btn-close"
                    type="button"
                    onClick={onClose}
                    aria-label="Close student form"
                >
                    X
                </button>
            </div>

            {/* React handles submission and the controlled input values. */}
            <form id="studentForm" onSubmit={handleSubmit}>
                <div className="formField">
                    <label htmlFor="studentName">Student Name</label>
                    <input
                        type="text"
                        id="studentName"
                        placeholder="Enter student name here..."
                        value={studentName}
                        onChange={(event) => setStudentName(event.target.value)}
                        required
                        disabled={isLoadingStudent || isSaving}
                    />
                </div>

                <div className="formField">
                    <label htmlFor="studentGradYear">Graduation Year</label>
                    <select
                        id="studentGradYear"
                        value={studentGradYear}
                        onChange={(event) =>
                            setStudentGradYear(event.target.value)
                        }
                        required
                        disabled={isLoadingStudent || isSaving}
                    >
                        <option value="" disabled>
                            Select Graduation Year
                        </option>
                        {/* Add or remove years here to match your project options. */}
                        <option value="2024">2024</option>
                        <option value="2025">2025</option>
                        <option value="2026">2026</option>
                        <option value="2027">2027</option>
                        <option value="2028">2028</option>
                    </select>
                </div>

                {/* Show API and form-loading feedback inside the modal. */}
                {isLoadingStudent && <p>Loading student...</p>}
                {error && <p role="alert">{error}</p>}

                <div className="formField">
                    <button
                        className="btn"
                        type="submit"
                        disabled={isSaving || isLoadingStudent}
                    >
                        {isSaving ? "Saving..." : "Submit"}
                    </button>
                </div>
            </form>
        </section>
    );
}

export default Section;
