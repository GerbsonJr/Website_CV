
$(document).ready(function() {

    $("#calculate").click(function() {
        const leftValue = $("#left").val().trim();
        const rightValue = $("#right").val().trim();
        const operator = $("#operator").val();

        if (!/^\d+$/.test(leftValue) ||
            !/^\d+$/.test(rightValue)) {
            alert("Error :(");
            return;
        }

        const left = Number(leftValue);
        const right = Number(rightValue);

        if (!Number.isSafeInteger(left) ||
            !Number.isSafeInteger(right)) {
            alert("Error :(");
            return;
        }

        if ((operator === "/" || operator === "%") && right === 0) {
            alert("It's over 9000!");
            return;
        }

        let result;

        switch (operator) {
            case "+":
                result = left + right;
                break;
            case "-":
                result = left - right;
                break;
            case "*":
                result = left * right;
                break;
            case "/":
                result = left / right;
                break;
            case "%":
                result = left % right;
                break;
        }

        console.log(result);
        alert(result);
    });

    setInterval(function() {
        alert("Please, use me...");
    }, 30000);

});
