let employees = [];
let nextId = 1;

const form = document.querySelector("form");
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const dateInput = document.getElementById("dateOfBirth");
const positionInput = document.getElementById("position");
const tableBody = document.querySelector("tbody");
const badge = document.querySelector(".badge");
const footerCount = document.querySelector(".footer span");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = fullNameInput.value.trim();
  const email = emailInput.value.trim();
  const date = dateInput.value;
  const position = positionInput.value;

  if (!name || !email || !date || !position) {
    alert("Vui lòng nhập đầy đủ thông tin");
    return;
  }

  const newEmployee = {
    id: nextId++,
    name: name,
    email: email,
    date: date,
    position: position,
  };

  employees.push(newEmployee);

  form.reset();

  renderEmployees();
});

function renderEmployees() {
  tableBody.innerHTML = "";

  employees.forEach((emp) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
        <td>${emp.id}</td>
        <td>${emp.name}</td>
        <td>${emp.email}</td>
        <td>${emp.date}</td>
        <td>${emp.position}</td>
        <td>
        <button onclick="editEmployee(${emp.id})">Sửa</button>
        <button onclick="deleteEmployee(${emp.id})">Xóa</button>
        </td>
        `;

    tableBody.appendChild(tr);
  });

  const total = employees.length;
  badge.textContent = total + " nhân viên";
  footerCount.textContent = "Tổng số nhân viên: " + total;
}

function editEmployee(id) {
  const emp = employees.find((e) => e.id === id);

  fullNameInput.value = emp.name;
  emailInput.value = emp.email;
  dateInput.value = emp.date;
  positionInput.value = emp.position;

  employees = employees.filter((e) => e.id !== id);

  renderEmployees();

  window.scrollTo(0, 0);
}

function deleteEmployee(id) {
  const emp = employees.find((e) => e.id === id);

  if (!confirm("Bạn có chắc muốn xóa " + emp.name + " ?")) return;

  employees = employees.filter((e) => e.id !== id);

  renderEmployees();
}

renderEmployees();
