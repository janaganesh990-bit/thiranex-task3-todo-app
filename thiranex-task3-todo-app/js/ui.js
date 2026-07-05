function updateStats() {

    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const remaining = total - completed;

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("remainingTasks").textContent = remaining;

}

function getFilteredTasks() {

    switch (currentFilter) {

        case "active":
            return tasks.filter(task => !task.completed);

        case "completed":
            return tasks.filter(task => task.completed);

        default:
            return tasks;
    }

}

function renderTasks() {

    const taskList = document.getElementById("taskList");
    const emptyState = document.getElementById("emptyState");

    taskList.innerHTML = "";

    const filteredTasks = getFilteredTasks();

    if(filteredTasks.length===0){

    emptyState.innerHTML=`
        <h3>📋 No Tasks Found</h3>
        <p>Add a new task or change the filter.</p>
    `;

    emptyState.style.display="block";

}else{

    emptyState.style.display="none";

}

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `

            <div class="task-left">

                <input
                    type="checkbox"
                    class="complete-checkbox"
                    data-id="${task.id}"
                    ${task.completed ? "checked" : ""}
                >

                <span>${task.text}</span>

            </div>

            <div class="task-actions">

                <button
                    class="edit-btn"
                    data-id="${task.id}">
                    ✏️
                </button>

                <button
                    class="delete-btn"
                    data-id="${task.id}">
                    🗑
                </button>

            </div>

        `;

        taskList.appendChild(li);

    });

    updateStats();

}