const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu")
const close = document.getElementById("close")
hamburger.addEventListener('click', e => {
menu.classList.toggle("active")
})
close.addEventListener("click", e => {
menu.classList.remove("active")
})