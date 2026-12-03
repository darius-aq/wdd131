const form = document.querySelector("#contact-section");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const registeredEmail = getEmail()|| 0;
    const email = document.querySelector("#email").value;
    
    if (registeredEmail == email.trim()){
        alert("You have already send this email. Do not send more than one request");
    }
    else{
        localStorage.setItem("send-email", JSON.stringify(email));
        document.querySelector(".form-section").classList.add("submited");
        document.querySelector(".thanks-message").classList.add("display-thanks");
    }
});

function getEmail(){
    return JSON.parse(localStorage.getItem("send-email"));
}