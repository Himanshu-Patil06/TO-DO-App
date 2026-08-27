let inputTask = document.getElementById("txt1");
let taskList = document.getElementById("task-list");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const new_task = (task) => {
    const div = document.createElement("div");


    div.classList.add("task-card")
    div.classList.add((task.completed) ? "completed" : "uncompleted")
    div.innerHTML =
        `<input type="checkbox" ${task.completed ? "checked" : ""} data-id="${task.id}" />
        <p>${task.text}</p>
        <button data-id="${task.id}" ><i class="fa-solid fa-trash"></i></button>`

    return div;
}


tasks.forEach(element => {
    const task = new_task(element);

    taskList.append(task);

});



function addTask() {

    if (inputTask.value.trim()) {
        const taskData = {
            id: Date.now(),
            text: inputTask.value.trim(),
            completed: false
        }
        const task = new_task(taskData)


        tasks.push(taskData);
        localStorage.setItem("tasks", JSON.stringify(tasks))
        inputTask.value = "";
        taskList.append(task);
    }

}


taskList.addEventListener("change", function (event) {

    if (event.target.type === "checkbox") {
        let id = Number(event.target.dataset.id);
        const task = tasks.find(task => task.id == id)
        task.completed = event.target.checked;
        localStorage.setItem("tasks", JSON.stringify(tasks))
        let taskCard = event.target.parentElement;
        let completed = event.target.checked;
        taskCard.classList.toggle("completed", completed)
        taskCard.classList.toggle("uncompleted", !completed)
    }
})

taskList.addEventListener("click", function (event) {
    let button = event.target.closest("button")
    if (button) {
        let id = Number(button.dataset.id);
        tasks = tasks.filter(task => task.id != id)
        localStorage.setItem("tasks", JSON.stringify(tasks))
        button.parentElement.remove();
    }

})



