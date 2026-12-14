var taskInput = document.getElementById("taskInput");
var addBtn = document.getElementById("addBtn");
var tasksList = document.getElementById("tasksList");
var finishBtn = document.getElementById("finishBtn");
var deleteBtn = document.getElementById("deleteBtn");
var tasksCount = document.getElementById("tasksCount");
var completedCount = document.getElementById("completedCount");

var tasks = [];

function addTask() {
  var text = taskInput.value;

  if (text == "") {
    alert("Please write a task first");
    return;
  }

  var newTask = {
    text: text,
    done: false,
    selected: false
  };

  tasks.push(newTask);
  taskInput.value = "";
  showTasks();
}

function showTasks() {
  tasksList.innerHTML = "";

  if (tasks.length == 0) {
    tasksList.innerHTML = '<div class="task-item empty">No Tasks To Show</div>';
  }

  for (var i = 0; i < tasks.length; i++) {
    var className = "task-item";

    if (tasks[i].done == true) {
      className = className + " done";
    }
    if (tasks[i].selected == true) {
      className = className + " selected";
    }

    tasksList.innerHTML += '<div class="' + className + '" onclick="selectTask(' + i + ')">' + tasks[i].text + '</div>';
  }

  updateCounters();
}

function selectTask(index) {
  if (tasks[index].selected == true) {
    tasks[index].selected = false;
  } else {
    tasks[index].selected = true;
  }
  showTasks();
}

function finishTasks() {
  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].selected == true) {
      tasks[i].done = true;
      tasks[i].selected = false;
    }
  }
  showTasks();
}

function deleteTasks() {
  var newTasks = [];

  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].selected == false) {
      newTasks.push(tasks[i]);
    }
  }

  tasks = newTasks;
  showTasks();
}

function updateCounters() {
  var done = 0;

  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].done == true) {
      done++;
    }
  }

  tasksCount.innerHTML = tasks.length - done;
  completedCount.innerHTML = done;
}

addBtn.onclick = addTask;
finishBtn.onclick = finishTasks;
deleteBtn.onclick = deleteTasks;

taskInput.onkeyup = function (e) {
  if (e.key == "Enter") {
    addTask();
  }
};