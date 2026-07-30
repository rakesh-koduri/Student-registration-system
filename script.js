// script.js

// Get references to form and table body
const form = document.getElementById('studentForm');
const studentTableBody = document.getElementById('studentTableBody');

// Initialize students array from localStorage or empty
let students = JSON.parse(localStorage.getItem('students')) || [];
let editIndex = null;

function saveToLocalStorage() {
  localStorage.setItem('students', JSON.stringify(students));
}

function renderStudents() {
  studentTableBody.innerHTML = '';
  students.forEach((student, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.id}</td>
      <td>${student.email}</td>
      <td>${student.contact}</td>
      <td>
        <button class="edit-btn" onclick="editStudent(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteStudent(${index})">Delete</button>
      </td>
    `;
    studentTableBody.appendChild(row);
  });
}

function validateInputs(name, id, email, contact) {
  const nameRegex = /^[a-zA-Z ]+$/;
  const idRegex = /^[A-Za-z0-9]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const contactRegex = /^\d+$/;

  return (
    nameRegex.test(name) &&
    idRegex.test(id) &&
    emailRegex.test(email) &&
    contactRegex.test(contact)
  );
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('studentName').value.trim();
  const id = document.getElementById('studentID').value.trim();
  const email = document.getElementById('email').value.trim();
  const contact = document.getElementById('contact').value.trim();

  if (!name || !id || !email || !contact) {
    alert('All fields are required.');
    return;
  }

  if (!validateInputs(name, id, email, contact)) {
    alert('Please enter valid inputs.');
    return;
  }

  const newStudent = { name, id, email, contact };

  if (editIndex !== null) {
    students[editIndex] = newStudent;
    editIndex = null;
  } else {
    students.push(newStudent);
  }

  saveToLocalStorage();
  renderStudents();
  form.reset();
});

window.editStudent = function(index) {
  const student = students[index];
  document.getElementById('studentName').value = student.name;
  document.getElementById('studentID').value = student.id;
  document.getElementById('email').value = student.email;
  document.getElementById('contact').value = student.contact;
  editIndex = index;
};

window.deleteStudent = function(index) {
  if (confirm('Are you sure you want to delete this record?')) {
    students.splice(index, 1);
    saveToLocalStorage();
    renderStudents();
  }
};

// Initial render
renderStudents();
