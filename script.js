// script.js
const taskList = document.getElementById('task-list');
const newTaskInput = document.getElementById('new-task');
const addTaskButton = document.getElementById('add-task');
let taskId = 0;

// Function to add new task
function addTask() {
    const newTaskText = newTaskInput.value.trim();
    if (newTaskText !== '') {
        const newTask = {
            id: taskId,
            text: newTaskText,
            completed: false
        };
        taskId++;
        // Save to local storage
        const tasks = getTasksFromLocalStorage();
        tasks.push(newTask);
        saveTasksToLocalStorage(tasks);
        // Render new task
        renderTask(newTask);
        newTaskInput.value = '';
    }
}

// Function to delete task
function deleteTask(taskId) {
    console.log(`Deleting task with id ${taskId}`);
    const tasks = getTasksFromLocalStorage();
    const updatedTasks = tasks.filter(task => task.id !== taskId);
    saveTasksToLocalStorage(updatedTasks);
    // Remove task from UI
    const taskToRemove = taskList.querySelector(`li[data-task-id="${taskId}"]`);
    taskToRemove.remove();
}

// Function to toggle task completion
function toggleTaskCompletion(taskId) {
    console.log(`Toggling task completion for task with id ${taskId}`);
    const tasks = getTasksFromLocalStorage();
    const taskToUpdate = tasks.find(task => task.id === taskId);
    taskToUpdate.completed = !taskToUpdate.completed;
    saveTasksToLocalStorage(tasks);
    // Update task in UI
    const taskToUpdateUI = taskList.querySelector(`li[data-task-id="${taskId}"]`);
    if (taskToUpdate.completed) {
        taskToUpdateUI.classList.add('completed');
    } else {
        taskToUpdateUI.classList.remove('completed');
    }
}

// Function to render task
function renderTask(task) {
    const taskElement = document.createElement('li');
    taskElement.textContent = task.text;
    taskElement.dataset.taskId = task.id;
    if (task.completed) {
        taskElement.classList.add('completed');
    }
    taskElement.addEventListener('click', () => toggleTaskCompletion(task.id));
    taskElement.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.addEventListener('click', () => deleteTask(task.id));
        taskElement.appendChild(deleteButton);
    });
    taskList.appendChild(taskElement);
}

// Function to get tasks from local storage
function getTasksFromLocalStorage() {
    const storedTasks = localStorage.getItem('tasks');
    if (storedTasks) {
        return JSON.parse(storedTasks);
    } else {
        return [];
    }
}

// Function to save tasks to local storage
function saveTasksToLocalStorage(tasks) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Event listener for add task button
addTaskButton.addEventListener('click', addTask);

// Get tasks from local storage and render them
const tasks = getTasksFromLocalStorage();
tasks.forEach(renderTask);