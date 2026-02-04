const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseenter", () => {
    noBtn.style.display = "none";
});

function goToYesPage() {
    window.location.href = "yes.html";
}
