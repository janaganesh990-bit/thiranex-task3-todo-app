const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter-btn");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {

        alert("Please enter a task.");
        return;

    }

    const duplicate = tasks.some(task =>
        task.text.toLowerCase() === taskText.toLowerCase()
    );

    if (duplicate) {

        alert("Task already exists.");
        return;

    }

    const task = {

        id: Date.now(),
        text: taskText,
        completed: false

    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    taskInput.value = "";

    taskInput.focus();

}

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(event){

    if(event.key === "Enter"){
        addTask();
    }

});

taskList.addEventListener("change", function(event){

    if(event.target.classList.contains("complete-checkbox")){

        const id = Number(event.target.dataset.id);

        const task = tasks.find(task => task.id === id);

        if(task){

            task.completed = event.target.checked;

            saveTasks();

            renderTasks();

        }

    }

});

taskList.addEventListener("click", function(event){

    const id = Number(event.target.dataset.id);

    if(event.target.classList.contains("delete-btn")){

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();

        renderTasks();

    }

    if(event.target.classList.contains("edit-btn")){

        const task = tasks.find(task => task.id === id);

        const updatedText = prompt("Edit Task:", task.text);

        if(updatedText !== null && updatedText.trim() !== ""){

            task.text = updatedText.trim();

            saveTasks();

            renderTasks();

        }

    }

});

filterButtons.forEach(button=>{

    button.addEventListener("click",function(){

        currentFilter=this.dataset.filter;

        filterButtons.forEach(btn=>btn.classList.remove("active"));

        this.classList.add("active");

        renderTasks();

    });

});

clearCompletedBtn.addEventListener("click",function(){

    tasks = tasks.filter(task=>!task.completed);

    saveTasks();

    renderTasks();

});

loadTasks();

renderTasks();