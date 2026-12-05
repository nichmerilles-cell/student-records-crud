
const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");
const message = document.getElementById("message");

const API = "api/";

function showMessage(text, success = true) {
    message.textContent = text;
    message.style.color = success ? "green" : "red";
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[char];
    });
}


async function loadStudents() {
    try {
        const response = await fetch(API + "read.php");
        const result = await response.json();

        if (!result.success) {
            studentTable.innerHTML =
                '<tr><td colspan="5">Unable to load students.</td></tr>';
            return;
        }

        if (result.students.length === 0) {
            studentTable.innerHTML =
                '<tr><td colspan="5">No student records yet.</td></tr>';
            return;
        }

        studentTable.innerHTML = result.students.map(student => `
            <tr>
                <td>${escapeHTML(student.id)}</td>
                <td>${escapeHTML(student.name)}</td>
                <td>${escapeHTML(student.course)}</td>
                <td>${escapeHTML(student.year_level)}</td>
                <td>
                    <button class="edit-btn" onclick="editStudent(${Number(student.id)})">
                        Edit
                    </button>
                    <button class="delete-btn" onclick="deleteStudent(${Number(student.id)})">
                        Delete
                    </button>
                </td>
            </tr>
        `).join("");

    } catch (error) {
        studentTable.innerHTML =
            '<tr><td colspan="5">Connection error. Check your server.</td></tr>';
    }
}


studentForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const formData = new FormData(studentForm);

    try {
        const response = await fetch(API + "create.php", {
            method: "POST",
            body: formData
        });

        const result = await response.json();

        if (result.success) {
            showMessage("Student added successfully!");
            studentForm.reset();
            loadStudents();
        } else {
            showMessage(result.error || "Unable to add student.", false);
        }

    } catch (error) {
        showMessage("Connection error. Check your server.", false);
    }
});


async function editStudent(id) {
    const name = prompt("Enter new student name:");
    if (name === null || name.trim() === "") return;

    const course = prompt("Enter new course:");
    if (course === null || course.trim() === "") return;

    const yearLevel = prompt("Enter year level (1-5):");
    if (yearLevel === null) return;

    const formData = new FormData();
    formData.append("id", id);
    formData.append("name", name.trim());
    formData.append("course", course.trim());
    formData.append("year_level", yearLevel);

    try {
        const response = await fetch(API + "update.php", {
            method: "POST",
            body: formData
        });

        const result = await response.json();

        if (result.success) {
            showMessage("Student updated successfully!");
            loadStudents();
        } else {
            showMessage(result.error || "Unable to update student.", false);
        }

    } catch (error) {
        showMessage("Connection error.", false);
    }
}


async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    const formData = new FormData();
    formData.append("id", id);

    try {
        const response = await fetch(API + "delete.php", {
            method: "POST",
            body: formData
        });

        const result = await response.json();

        if (result.success) {
            showMessage("Student deleted successfully!");
            loadStudents();
        } else {
            showMessage(result.error || "Unable to delete student.", false);
        }

    } catch (error) {
        showMessage("Connection error.", false);
    }
}


loadStudents();
