// Obtain references to DOM elements
const newTaskInput = document.getElementById('new-task-input');
const addTaskButton = document.getElementById('add-task-button');
const taskList = document.getElementById('task-list');

// Attach event listener to the add task button
addTaskButton.addEventListener('click', handleAddTask);

// Attach a single event listener to the taskList for event delegation
taskList.addEventListener('click', handleTaskActions);

// Function to handle adding a new task (to be defined in a subsequent task)
function handleAddTask() {
    const taskText = newTaskInput.value.trim();

    if (taskText !== '') {
        const newTaskElement = createTaskElement(taskText);
        taskList.appendChild(newTaskElement);
        newTaskInput.value = '';
    }
}

// Function to handle clicks within the task list using event delegation
function handleTaskActions(event) {
    const target = event.target;

    if (target.type === 'checkbox') {
        toggleTaskComplete(target.closest('li')); // Pass the parent li element
    } else if (target.classList.contains('edit-button')) {
        editTask(target.closest('li')); // Pass the parent li element
    } else if (target.classList.contains('delete-button')) {
        deleteTask(target.closest('li')); // Pass the parent li element
    }
}

// Function to create a new task element
function createTaskElement(taskText) {
    const listItem = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = taskText;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';

    const editButton = document.createElement('button');
    editButton.textContent = 'Edit';
    editButton.classList.add('edit-button');

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.classList.add('delete-button');

    listItem.appendChild(checkbox);
    listItem.appendChild(span);
    listItem.appendChild(editButton);
    listItem.appendChild(deleteButton);

    return listItem;
}

// Placeholder functions for future tasks
function toggleTaskComplete(taskElement) {
    taskElement.classList.toggle('completed');
}

function editTask(taskElement) {
    const span = taskElement.querySelector('span');
    const editButton = taskElement.querySelector('.edit-button');

    // Check if the task is currently in "edit" mode (input field exists)
    const input = taskElement.querySelector('input[type="text"]');

    if (input) { // Currently in "save" mode, so save changes
        span.textContent = input.value;
        taskElement.replaceChild(span, input); // Replace input with span
        editButton.textContent = 'Edit';
    } else { // Currently in "edit" mode, so enable editing
        const currentTaskText = span.textContent;
        const editInput = document.createElement('input');
        editInput.type = 'text';
        editInput.value = currentTaskText;

        taskElement.replaceChild(editInput, span); // Replace span with input
        editButton.textContent = 'Save';
    }
}

function deleteTask(taskElement) {
    taskElement.remove();
}