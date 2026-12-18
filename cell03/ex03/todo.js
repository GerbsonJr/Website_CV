const list = document.getElementById("ft_list");
const button = document.getElementById("new");

function createTodo(text)
{
    const todo = document.createElement("div");

    todo.className = "todo";
    todo.textContent = text;

    todo.addEventListener("click", function()
    {
        if (confirm("Do you want to delete this TO DO"))
        {
            todo.remove();
            saveTodos();
        }
    });

    list.insertBefore(todo, list.firstChild);

    saveTodos();
}

function saveTodos()
{
    const todos = [];
    const items = list.children;

    for (let i = 0; i < items.length; i++)
    {
        todos.push(items[i].textContent);
    }

    document.cookie = "todos=" +
        encodeURIComponent(JSON.stringify(todos)) +
        "; max-age=31536000; path=/";
}

function loadTodos()
{
    const cookies = document.cookie.split("; ");
    
    for (let i = 0; i < cookies.length; i++)
    {
        if (cookies[i].startsWith("todos="))
        {
            const data = cookies[i].substring(6);
            const todos = JSON.parse(decodeURIComponent(data));

            for (let j = todos.length - 1; j >= 0; j--)
            {
                createTodo(todos[j]);
            }

            return;
        }
    }
}

button.addEventListener("click", function()
{
    let text = prompt("Enter a new TO DO:");

    if (text !== null && text.trim() !== "")
    {
        createTodo(text.trim());
    }
});

loadTodos();