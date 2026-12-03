const buttonNext = document.querySelectorAll(".next");
const onlineCard = document.querySelector("#online-resources");
const productCard = document.querySelector("#product-resources");

buttonNext.forEach(button => {
    button.addEventListener("click", toggleClasses);
});

function toggleClasses(){
    onlineCard.classList.toggle("displayed-gallery");
    productCard.classList.toggle("displayed-gallery");
    onlineCard.classList.toggle("hidden-gallery");
    productCard.classList.toggle("hidden-gallery");
}
