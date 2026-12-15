var todoItemList = [];
var filterItems = [];
var localStorageKeyName = "todoList";

readLocalData();
renderTaskList();

var courseNAme = "Angular"

courseNAme = true;

document.getElementById("addBtn").addEventListener("click", addTask);

function readLocalData() {
  const localData = localStorage.getItem(localStorageKeyName);
  debugger;
  if (localData != null) {
    const jsonData = JSON.parse(localData);
    todoItemList = jsonData;
    filterItems = jsonData;
    hideShowNoRecordSection();
  }
}

function hideShowNoRecordSection() {
  if (todoItemList.length == 0) {
      document.getElementById("noRecP").style.display = "block";
    } else {
      document.getElementById("noRecP").style.display = "none";
    }
}

function removeTask() {
  debugger;
  //if index is there
  //todoItemList.splice(taskIndex,1);
  //renderTaskList();

  // const selectedTaskToRemove = this.parentElement.children[0].innerText;
  // debugger;
  // const taskIndex  =  todoItemList.findIndex(m=>m ==selectedTaskToRemove);
  // todoItemList.splice(taskIndex,1);

  const selectedTaskToRemove = this.parentElement.children[0].innerText;
  const taskIndex  =  todoItemList.findIndex(m=>m ==selectedTaskToRemove);
  todoItemList.splice(taskIndex,1);

  const parentLi = this.parentElement; 
  document.getElementById("task-list").removeChild(parentLi);

  storeData();

  // renderTaskList();
}

function storeData() {
  const strngArray = JSON.stringify(todoItemList);
  localStorage.setItem(localStorageKeyName, strngArray);
}

function renderTaskList() {
  document.getElementById("task-list").innerHTML = "";
  for (let index = 0; index < filterItems.length; index++) {
    const taskName = filterItems[index];
    const taskLi = document.createElement("li");
    const taskSpan = document.createElement("span");
    taskSpan.innerText = taskName;
    taskLi.append(taskSpan);
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.innerText = "Remove";
    taskLi.append(deleteBtn);
    //deleteBtn.addEventListener('click', () => removeTask(index));
    deleteBtn.addEventListener("click", removeTask);
    document.getElementById("task-list").append(taskLi);
  }
}

function addTask() {
  debugger;
  const taskName = document.getElementById("task-input").value;
  if (taskName != "") {
    const isTaskExist = todoItemList.includes(taskName);
    if (isTaskExist == true) {
      alert("Task Already Exists");
    } else {
      todoItemList.unshift(taskName);
      filterItems.unshift(taskName);
      storeData();
      alert("Task Added");
      document.getElementById("task-input").value = "";
      renderTaskList();
      hideShowNoRecordSection()
    }
  } else {
    alert("Provide Task Name");
  }
}

function onFilter() {
  debugger;
  const filterText = document.getElementById("search-input").value;
  if (filterText.length >= 3) {
    const filterData = todoItemList.filter((m) => m.toLowerCase().includes(filterText.toLowerCase()));
    filterItems = filterData;
    renderTaskList();
  } else {
    if (filterText == "") {
      filterItems = todoItemList;
      renderTaskList();
    }
  }
}
