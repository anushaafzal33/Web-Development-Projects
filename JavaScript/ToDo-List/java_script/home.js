window.onload = function () {
  let currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (!currentUser) {
    window.location.href = "../index.html"; 
  } else {
    document.getElementById("username").innerText = `Welcome, ${currentUser.name}`;
    loadTodoList(currentUser.email); 
  }
};

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "../index.html"; 
}

// for ToDo list 
function loadTodoList(userEmail) {
  const todoList = JSON.parse(localStorage.getItem(`todo_${userEmail}`)) || [];
  const todoListElement = document.getElementById("todo-list");
  todoListElement.innerHTML = ""; 

  todoList.forEach((task, index) => {
    const listItem = document.createElement("li");
    listItem.innerText = task;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.innerText = "Delete";
    deleteButton.onclick = function () {
      deleteTask(userEmail, index);
    };

    listItem.appendChild(deleteButton);
    todoListElement.appendChild(listItem);
  });
}


document.getElementById("todo-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const userEmail = currentUser.email;
  const todoInput = document.getElementById("todo-input");
  const newTask = todoInput.value.trim();

  if (newTask) {
    const todoList = JSON.parse(localStorage.getItem(`todo_${userEmail}`)) || [];
    todoList.push(newTask);
    localStorage.setItem(`todo_${userEmail}`, JSON.stringify(todoList));
    loadTodoList(userEmail); 
    todoInput.value = "";
  }
});

// Delete a task from the ToDo list
function deleteTask(userEmail, taskIndex) {
  const todoList = JSON.parse(localStorage.getItem(`todo_${userEmail}`)) || [];
  todoList.splice(taskIndex, 1); 
  localStorage.setItem(`todo_${userEmail}`, JSON.stringify(todoList));
  loadTodoList(userEmail); 
}