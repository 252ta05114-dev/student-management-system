
let students = JSON.parse(
    localStorage.getItem("students")
) || [];

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const search = document.getElementById("search");

const nameInput = document.getElementById("name");
const rollInput = document.getElementById("roll");
const emailInput = document.getElementById("email");
const departmentInput = document.getElementById("department");
const yearInput = document.getElementById("year");
const phoneInput = document.getElementById("phone");
const studentIdInput = document.getElementById("studentId");

function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents(data = students) {
    table.innerHTML = "";

    data.forEach(student => {
        const row = document.createElement("tr");

        [
            student.roll,
            student.name,
            student.email,
            student.department,
            student.year,
            student.phone
        ].forEach(value => {
            const td = document.createElement("td");
            td.textContent = value;
            row.appendChild(td);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.onclick = () => editStudent(student.id);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = () => deleteStudent(student.id);

        actionCell.append(editButton, deleteButton);
        row.appendChild(actionCell);

        table.appendChild(row);
    });

    document.getElementById("totalStudents").textContent =
        students.length;

    document.getElementById("totalDepartments").textContent =
        new Set(students.map(s => s.department)).size;
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = studentIdInput.value;

    const student = {
        id: id || Date.now().toString(),
        name: nameInput.value.trim(),
        roll: rollInput.value.trim(),
        email: emailInput.value.trim(),
        department: departmentInput.value,
        year: yearInput.value,
        phone: phoneInput.value.trim()
    };

    if (students.some(s =>
        s.roll.toLowerCase() === student.roll.toLowerCase()
        && s.id !== id
    )) {
        alert("Roll number already exists!");
        return;
    }

    if (students.some(s =>
        s.email.toLowerCase() === student.email.toLowerCase()
        && s.id !== id
    )) {
        alert("Email already exists!");
        return;
    }

    if (id) {
        const index = students.findIndex(s => s.id === id);
        students[index] = student;
        alert("Student updated successfully!");
    } else {
        students.push(student);
        alert("Student added successfully!");
    }

    saveData();
    displayStudents();
    resetForm();
});

function editStudent(id) {
    const student = students.find(s => s.id === id);

    studentIdInput.value = student.id;
    nameInput.value = student.name;
    rollInput.value = student.roll;
    emailInput.value = student.email;
    departmentInput.value = student.department;
    yearInput.value = student.year;
    phoneInput.value = student.phone;

    document.getElementById("formTitle").textContent =
        "Edit Student";

    document.getElementById("submitBtn").textContent =
        "Update Student";

    document.getElementById("cancelBtn").hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteStudent(id) {
    if (confirm("Are you sure you want to delete this student?")) {
        students = students.filter(s => s.id !== id);

        saveData();
        displayStudents();

        alert("Student deleted successfully!");
    }
}

function resetForm() {
    form.reset();
    studentIdInput.value = "";

    document.getElementById("formTitle").textContent =
        "Add Student";

    document.getElementById("submitBtn").textContent =
        "Add Student";

    document.getElementById("cancelBtn").hidden = true;
}

document.getElementById("cancelBtn").addEventListener(
    "click", resetForm
);

search.addEventListener("input", function() {
    const keyword = search.value.toLowerCase();

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(keyword) ||
        student.roll.toLowerCase().includes(keyword) ||
        student.department.toLowerCase().includes(keyword)
    );

    displayStudents(filteredStudents);
});

// Load saved student records
displayStudents();
