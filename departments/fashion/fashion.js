let hearts = document.querySelectorAll(".heart");

hearts.forEach(function(heart) {
    heart.style.cursor = "pointer";
    heart.onclick = function() {
        if (heart.textContent === "♡") {
            heart.textContent = "♥";
            heart.style.color = "red";
        } else {
            heart.textContent = "♡";
            heart.style.color = "";
        }
    };
});

let buttons = document.querySelectorAll(".bag");

buttons.forEach(function(button) {
    button.onclick = function() {
        let product = button.closest(".product");
        let name = product.querySelector("h3").textContent;
        alert(name + " selected!");
        button.textContent = "Selected";
        button.style.backgroundColor = "#405363";
        button.style.color = "white";
    };
});

let colors = document.querySelectorAll(".color");

colors.forEach(function(color) {
    color.style.cursor = "pointer";
    color.onclick = function() {
        let group = color.parentElement;
        let options = group.querySelectorAll(".color");
        options.forEach(function(option) {
            option.style.outline = "none";
        });
        color.style.outline = "2px solid #405363";
        color.style.outlineOffset = "3px";
    };
});
