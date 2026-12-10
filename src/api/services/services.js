// Import the API endpoints this service uses.
import {
    createStudentURL,
    deleteStudentURL,
    editStudentURL,
    getStudentURL,
    getStudentsURL,
} from "../constents/urlConstents.js";

// Build the options object passed to fetch for each HTTP request.
function buildFetchOptions(method, bodyObject) {
    const fetchOptions = { method: method.toUpperCase() };

    // Only send a JSON body for requests that create or update a student.
    if (bodyObject !== undefined) {
        fetchOptions.body = JSON.stringify(bodyObject);
        fetchOptions.headers = { "Content-Type": "application/json" };
    }

    return fetchOptions;
}

// Send a request to the API and return its JSON response when one is provided.
async function makeAPICall(url, method, idParam, bodyObject) {
    // Add the student ID to the endpoint for requests about one student.
    if (idParam !== undefined && idParam !== null) {
        url += "/" + encodeURIComponent(idParam);
    }

    // Send the request to the server.
    const apiResponse = await fetch(url, buildFetchOptions(method, bodyObject));

    // Turn unsuccessful HTTP responses into errors the React form can display.
    if (!apiResponse.ok) {
        const responseMessage = await apiResponse.text();
        throw new Error(
            responseMessage || `API request failed with status ${apiResponse.status}.`
        );
    }

    // A 204 response is successful but has no response body to parse.
    if (apiResponse.status === 204) {
        return null;
    }

    // Some successful API calls may not return JSON, so check before parsing.
    const contentType = apiResponse.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
        return null;
    }

    return apiResponse.json();
}

// Retrieve the complete student list for the React table.
export async function getStudentList() {
    return makeAPICall(getStudentsURL, "GET");
}

// Retrieve one student so the edit form can be prefilled.
export async function getStudent(studentId) {
    return makeAPICall(getStudentURL, "GET", studentId);
}

// Create a student and let the calling React component decide what to display.
export async function addStudent(studentName, studentGradYear) {
    const newStudent = {
        studentId: -1,
        studentName,
        studentGradYear,
    };

    return makeAPICall(createStudentURL, "POST", undefined, newStudent);
}

// Update a student and return the API result to the calling React component.
export async function editStudent(studentId, studentName, studentGradYear) {
    const updatedStudent = {
        studentId,
        studentName,
        studentGradYear,
    };

    return makeAPICall(editStudentURL, "PUT", studentId, updatedStudent);
}

// Delete a student; the table can be refreshed by the calling React component.
export async function deleteStudent(studentId) {
    return makeAPICall(deleteStudentURL, "DELETE", studentId);
}
