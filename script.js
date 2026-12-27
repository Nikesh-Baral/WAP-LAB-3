$(document).ready(function() {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let filter = "all";

    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
        displayTasks();
    }

    function displayTasks() {
        $("#taskList").empty();

        tasks.forEach(function(task) {
            if (filter === "pending" && task.completed) return;
            if (filter === "completed" && !task.completed) return;

            let item = $(`
                <li class="list-group-item d-flex align-items-center gap-2" data-id="${task.id}">
                    <input type="checkbox" class="check">
                    <span class="title flex-grow-1"></span>
                    <button class="btn btn-warning btn-sm editBtn">Edit</button>
                    <button class="btn btn-danger btn-sm deleteBtn">Delete</button>
                </li>
            `);
            item.find(".title").text(task.title).toggleClass("done", task.completed);
            item.find(".check").prop("checked", task.completed);
            $("#taskList").append(item);
        });

        let done = tasks.filter(task => task.completed).length;
        $("#total").text(tasks.length);
        $("#pending").text(tasks.length - done);
        $("#completed").text(done);
    }

    function findTask(element) {
        let id = $(element).closest("li").attr("data-id");
        return tasks.find(task => String(task.id) === id);
    }

    $("#addBtn").click(function() {
        let taskTitle = $("#taskInput").val().trim();

        if (taskTitle === "") {
            alert("Please enter a task!");
            return;
        }

        let newTask = {
            id: Date.now().toString(),
            title: taskTitle,
            completed: false
        };

        tasks.push(newTask);
        $("#taskInput").val("");
        saveTasks();
    });

    $("#taskInput").keydown(function(event) {
        if (event.key === "Enter") {
            $("#addBtn").click();
        }
    });

    $("#taskList").on("change", ".check", function() {
        findTask(this).completed = this.checked;
        saveTasks();
    });

    $("#taskList").on("click", ".editBtn", function() {
        let task = findTask(this);
        let newTitle = prompt("Edit task:", task.title);

        if (newTitle && newTitle.trim() !== "") {
            task.title = newTitle.trim();
            saveTasks();
        }
    });

    $("#taskList").on("click", ".deleteBtn", function() {
        let task = findTask(this);
        tasks = tasks.filter(t => t !== task);
        saveTasks();
    });

    $(".filterBtn").click(function() {
        filter = $(this).data("filter");
        $(".filterBtn").removeClass("btn-success").addClass("btn-light");
        $(this).removeClass("btn-light").addClass("btn-success");
        displayTasks();
    });

    $("#clearBtn").click(function() {
        tasks = tasks.filter(task => !task.completed);
        saveTasks();
    });

    tasks.forEach(task => {
        task.title = task.title || task.text;
        task.id = task.id || String(Math.random());
    });
    saveTasks();
});
