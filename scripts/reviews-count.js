const reviewDisplay = document.querySelector("#review-count");

function getCount(){
    return JSON.parse(localStorage.getItem("reviewCount"));
}
let reviews = getCount() || 0;


function incrementReviews() {
    reviews += 1;
    localStorage.setItem("reviewCount", JSON.stringify(reviews));
}

incrementReviews();

reviewDisplay.textContent = reviews;
