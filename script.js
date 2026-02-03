const form = document.getElementById("todoForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const task = input.value;

    const li = document.createElement("li");
    li.innerText = task;

    // complete task
    li.addEventListener("click", function () {
        li.classList.toggle("completed");
    });

    // delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "X";

    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(deleteBtn);
    list.appendChild(li);

    input.value = "";
});
