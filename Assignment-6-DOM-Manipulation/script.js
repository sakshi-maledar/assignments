// ---------------- COUNTER APPLICATION ----------------
let count = 0;
const counterDisplay = document.getElementById('counter');
const incrementBtn = document.getElementById('incrementBtn');
const decrementBtn = document.getElementById('decrementBtn');
const resetBtn = document.getElementById('resetBtn');

function updateCounter() {
  counterDisplay.textContent = count;
  if (count > 0) {
    counterDisplay.style.color = 'green';
  } else if (count < 0) {
    counterDisplay.style.color = 'red';
  } else {
    counterDisplay.style.color = 'black';
  }
}

incrementBtn.addEventListener('click', function () {
  count++;
  updateCounter();
});

decrementBtn.addEventListener('click', function () {
  count--;
  updateCounter();
});

resetBtn.addEventListener('click', function () {
  count = 0;
  updateCounter();
});

// ---------------- TO-DO LIST APPLICATION ----------------
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const totalTasks = document.getElementById('totalTasks');
const completedTasks = document.getElementById('completedTasks');
const emptyMessage = document.getElementById('emptyMessage');

function updateTaskSummary() {
  const tasks = taskList.querySelectorAll('.task-item');
  const completed = taskList.querySelectorAll('.task-item input[type="checkbox"]:checked');
  totalTasks.textContent = tasks.length;
  completedTasks.textContent = completed.length;
  emptyMessage.hidden = tasks.length !== 0;
}

taskForm.addEventListener('submit', function (event) {
  event.preventDefault(); // Stops the browser from reloading the page.
  const taskName = taskInput.value.trim();

  if (taskName === '') {
    alert('Please enter a task before adding.');
    taskInput.focus();
    return;
  }

  const listItem = document.createElement('li');
  listItem.className = 'task-item';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.setAttribute('aria-label', 'Mark task as completed');

  const taskText = document.createElement('span');
  taskText.className = 'task-text';
  taskText.textContent = taskName;

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.className = 'delete-btn';
  deleteButton.textContent = 'Delete';
  deleteButton.setAttribute('aria-label', `Delete ${taskName}`);

  checkbox.addEventListener('change', function () {
    listItem.classList.toggle('completed', checkbox.checked);
    updateTaskSummary();
  });

  deleteButton.addEventListener('click', function () {
    listItem.remove();
    updateTaskSummary();
  });

  listItem.append(checkbox, taskText, deleteButton);
  taskList.appendChild(listItem);
  taskInput.value = '';
  taskInput.focus();
  updateTaskSummary();
});

updateCounter();
updateTaskSummary();
