// Selecting elements
const addTaskBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Add Task Event
addTaskBtn.addEventListener("click", function () {

    if (taskInput.value === "") {
        alert("Please enter a task!");
        return;
    }

    // Create <li>
    const li = document.createElement("li");
    li.className = "list-group-item";

    // Task text
    const taskText = document.createElement("span");
    taskText.innerText = taskInput.value;

    // Toggle completed
    taskText.addEventListener("click", function () {
        taskText.classList.toggle("completed");
    });

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "btn btn-danger btn-sm";

    deleteBtn.addEventListener("click", function () {
        li.remove(); // remove() method
    });

    // Append elements
    li.appendChild(taskText);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";
});