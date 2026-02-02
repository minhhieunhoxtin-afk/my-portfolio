const lamp = document.getElementById("lamp");

lamp.addEventListener("mouseover", () => {
    lamp.style.animationPlayState = "paused";
});

lamp.addEventListener("mouseout", () => {
    lamp.style.animationPlayState = "running";
});
