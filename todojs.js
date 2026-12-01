var todoItemList = [];

readLocalData();
renderTaskList();

document.getElementById("addBtn").addEventListener('click',addTask)

function readLocalData() {
    const localData =  localStorage.getItem('todoList');
    debugger;
    const jsonData = JSON.parse(localData);
    todoItemList =  jsonData;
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

    const parentLi = this.parentElement;

    document.getElementById("task-list").removeChild(parentLi)

    const strngArray = JSON.stringify(todoItemList);
    localStorage.setItem("todoList", strngArray);
   // renderTaskList();
}

function renderTaskList() {
    document.getElementById('task-list').innerHTML = "";
    for (let index = 0; index < todoItemList.length; index++) {
        const taskName =  todoItemList[index];
        const taskLi =  document.createElement("li");
        const taskSpan = document.createElement("span");
        taskSpan.innerText = taskName;
        taskLi.append(taskSpan);
        const deleteBtn =  document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.innerText = "Remove"; 
        taskLi.append(deleteBtn); 
        //deleteBtn.addEventListener('click', () => removeTask(index));
        deleteBtn.addEventListener('click', removeTask);
        document.getElementById("task-list").append(taskLi);
    }
}

function addTask() {
  debugger;
  const taskName = document.getElementById("task-input").value;
  if (taskName != "") {
    todoItemList.unshift(taskName);
    const strngArray = JSON.stringify(todoItemList);
    localStorage.setItem("todoList", strngArray);
    alert("Task Added");
    document.getElementById("task-input").value = "";
    renderTaskList();
  } else {
    alert("Provide Task Name");
  }
}
