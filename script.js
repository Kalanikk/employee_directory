let employees = [];

function loadEmployees() {
    const search = document.getElementById("search").value.toLowerCase();
    const location = document.getElementById("locationFilter").value;
    const tbody = document.querySelector("#employeeTable tbody");
    tbody.innerHTML = "";

    const filtered = employees.filter(emp => {
        return (
            (emp.name.toLowerCase().includes(search) || emp.department.toLowerCase().includes(search)) &&
            (location === "" || emp.office_location === location)
        );
    });

    if (filtered.length === 0) {
        document.getElementById("alert").textContent = "No matching employees found.";
    } else {
        document.getElementById("alert").textContent = "";
    }

    filtered.forEach((emp, index) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${emp.name}</td>
            <td>${emp.designation}</td>
            <td>${emp.contact}</td>
            <td>${emp.department}</td>
            <td>${emp.office_location}</td>
            <td>
                <button onclick="openEdit(${index})">Edit</button>
                <button onclick="deleteEmployee(${index})">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

document.getElementById("addForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newEmployee = Object.fromEntries(formData.entries());
    employees.push(newEmployee);
    e.target.reset();
    loadEmployees();
    showAlert("Employee added successfully!");
});

function openEdit(index) {
    const emp = employees[index];
    document.getElementById("editId").value = index;
    document.getElementById("editName").value = emp.name;
    document.getElementById("editDesignation").value = emp.designation;
    document.getElementById("editContact").value = emp.contact;
    document.getElementById("editDepartment").value = emp.department;
    document.getElementById("editLocation").value = emp.office_location;

    document.getElementById("editModal").style.display = "block";
}

function closeEdit() {
    document.getElementById("editModal").style.display = "none";
}

document.getElementById("editForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const index = document.getElementById("editId").value;
    employees[index] = {
        name: document.getElementById("editName").value,
        designation: document.getElementById("editDesignation").value,
        contact: document.getElementById("editContact").value,
        department: document.getElementById("editDepartment").value,
        office_location: document.getElementById("editLocation").value,
    };
    closeEdit();
    loadEmployees();
    showAlert("Employee updated successfully!");
});

function deleteEmployee(index) {
    if (confirm("Are you sure you want to delete this employee?")) {
        employees.splice(index, 1);
        loadEmployees();
        showAlert("Employee deleted successfully!");
    }
}

function showAlert(message) {
    const alertBox = document.getElementById("alert");
    alertBox.textContent = message;
    alertBox.style.color = "green";
    setTimeout(() => {
        alertBox.textContent = "";
    }, 3000);
}
