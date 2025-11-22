let students = JSON.parse(localStorage.getItem("students")) || [];

displayStudents();

function addStudent() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;

    if (name === "" || roll === "") {
        alert("Please enter all details");
        return;
    }

    students.push({ name, roll });
    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();
    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
}

function displayStudents() {
    let table = document.getElementById("studentTable");
    table.innerHTML = "";

    students.forEach((stu, index) => {
        table.innerHTML += `
            <tr>
                <td>${stu.roll}</td>
                <td>${stu.name}</td>
                <td>
                    <button class="btn btn-danger btn-sm" onclick="deleteStudent(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function deleteStudent(index) {
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
}
function uploadStudents() {
    let fileInput = document.getElementById("fileInput");
    let file = fileInput.files[0];

    if (!file) {
        alert("Please select a JSON file!");
        return;
    }

    let reader = new FileReader();

    reader.onload = function (event) {
        try {
            let uploadedData = JSON.parse(event.target.result);

            if (!Array.isArray(uploadedData)) {
                alert("Invalid file format! Must be an array of student objects.");
                return;
            }

            // Add uploaded students
            uploadedData.forEach(student => {
                if (student.name && student.roll) {
                    students.push({
                        name: student.name,
                        roll: student.roll
                    });
                }
            });

            localStorage.setItem("students", JSON.stringify(students));
            displayStudents();

            alert("Students uploaded successfully!");

        } catch (error) {
            alert("Error reading file! Make sure it's valid JSON.");
        }
    };

    reader.readAsText(file);
}

