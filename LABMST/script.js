let tasks = [];

function addTask() {

    let name = document.getElementById("taskName").value;
    let priority = document.getElementById("priority").value;

    if (name === "") return;

    let task = {
        name: name,
        priority: priority,
        completed: false
    };

    tasks.push(task);
    document.getElementById("taskName").value = "";

    displayTasks(tasks);
}

function displayTasks(taskArray) {

    let list = document.getElementById("taskList");
    list.innerHTML = "";

    taskArray.forEach((task, index) => {

        let li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = task.name + " (" + task.priority + ") " +
        `<button onclick="completeTask(${index})">Complete</button>
<button onclick="deleteTask(${index})">Delete</button>`;

        list.appendChild(li);

    });
}

function completeTask(index) {
    tasks[index].completed = true;
    displayTasks(tasks);
}

function deleteTask(index) {
    tasks = tasks.filter((_, i) => i !== index);
    displayTasks(tasks);
}

function filterTasks(type) {

    if (type === "all") {
        displayTasks(tasks);
    }

    if (type === "completed") {
        displayTasks(tasks.filter(t => t.completed));
    }

    if (type === "pending") {
        displayTasks(tasks.filter(t => !t.completed));
    }

}