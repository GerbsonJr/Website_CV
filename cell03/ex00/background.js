const button = document.getElementById("changeColor");
button.addEventListener("click", function()
{
    const randomColor = Math.floor(Math.random() * 16777215);

    document.body.style.backgroundColor = "#" + randomColor.toString(16);
});