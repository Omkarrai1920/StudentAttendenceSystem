let students = JSON.parse(localStorage.getItem("students")) || [];
let attendance = JSON.parse(localStorage.getItem("attendance")) || {};

displayStudents();

function displayStudents() {
    let table = document.getElementById("studentTableBody");
    table.innerHTML = "";

    students.forEach((stu) => {
        table.innerHTML += `
            <tr>
                <td>${stu.roll}</td>
                <td>${stu.name}</td>
                <td>
                    <button class="btn btn-success btn-sm" onclick="markAttendance('${stu.roll}', 'Present')">Present</button>
                    <button class="btn btn-danger btn-sm ms-2" onclick="markAttendance('${stu.roll}', 'Absent')">Absent</button>
                    <span id="status-${stu.roll}" class="ms-3 badge">
                        ${attendance[stu.roll] || ""}
                    </span>
                </td>
            </tr>
        `;
    });
}

function markAttendance(roll, status) {
    attendance[roll] = status;
    localStorage.setItem("attendance", JSON.stringify(attendance));

    let badge = document.getElementById("status-" + roll);
    badge.innerHTML = status;
    badge.className = "badge " + (status === "Present" ? "bg-success" : "bg-danger");
}

function downloadAttendance() {
    const data = JSON.stringify(attendance, null, 4);
    const blob = new Blob([data], { type: "application/json" });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "attendance.json";
    a.click();
    URL.revokeObjectURL(url);
}
