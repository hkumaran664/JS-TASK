// Select elements
const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Add task
addBtn.addEventListener("click", function() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create list item
  const li = document.createElement("li");
  li.textContent = taskText;

  // Create delete button
  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.className = "delete";

  // Add delete functionality
  delBtn.addEventListener("click", function() {
    li.remove();
  });

  // Add button to list item
  li.appendChild(delBtn);

  // Add list item to ul
  taskList.appendChild(li);

  // Clear input
  taskInput.value = "";
});
