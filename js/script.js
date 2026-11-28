document.addEventListener("DOMContentLoaded", function () {
    console.log("PALAMU BEATS Website Loaded Successfully");

    const buttons = document.querySelectorAll("button");

    buttons.forEach(function (button) {
        button.addEventListener("click", function () {
            console.log("Button clicked:", button.textContent);
        });
    });

    console.log("PALAMU BEATS Ready!");
});
