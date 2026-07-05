const STORAGE_KEY = "todoTasks";

function saveTasks() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(tasks)
    );

}

function loadTasks() {

    const storedTasks = localStorage.getItem(STORAGE_KEY);

    if (storedTasks) {

        tasks = JSON.parse(storedTasks);

    }

}