const input = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

// Add task function
function addTask() {
  const taskText = input.value.trim();
  if (taskText === '') return;

  // Create list item
  const li = document.createElement('li');
  li.textContent = taskText;

  // Complete on click
  li.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  // Delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.className = 'delete-btn';
  deleteBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent marking as complete
    li.remove();
  });

  li.appendChild(deleteBtn);
  taskList.appendChild(li);
  input.value = '';
}

// Add task on button click
addBtn.addEventListener('click', addTask);

// Add task on Enter key
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});
