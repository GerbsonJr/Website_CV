
$(document).ready(function() {

    function saveTodos() {
        let todos = [];

        $("#ft_list .todo").each(function() {
            todos.push($(this).text());
        });

        localStorage.setItem("todos", JSON.stringify(todos));
    }

    function createTodo(text) {
        let todo = $("<div></div>")
            .addClass("todo")
            .text(text);

        $("#ft_list").prepend(todo);

        saveTodos();
    }

    function loadTodos() {
        let todos = JSON.parse(localStorage.getItem("todos")) || [];

        todos.forEach(function(text) {
            let todo = $("<div></div>")
                .addClass("todo")
                .text(text);

            $("#ft_list").append(todo);
        });
    }

    $("#new").click(function() {
        let text = prompt("Enter a new TO DO:");

        if (text !== null && text.trim() !== "") {
            createTodo(text.trim());
        }
    });

    $("#ft_list").on("click", ".todo", function() {
        if (confirm("Do you want to delete this TO DO?")) {
            $(this).remove();
            saveTodos();
        }
    });

    loadTodos();

});
