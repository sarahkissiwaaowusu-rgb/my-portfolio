const themeToggle =document.getElementById("theme-toggle")
if (themeToggle) {
    themeToggle.addEventListener("click", function(){
        document.body.classList.toggle("dark-mode");
        if (document.body.classList.contains("dark-mode")) {
            themeToggle.textContent = "Light Mode";
    } else{
        themeToggle.textContent = "Dark Mode";
    }
});
}
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");
if(contactForm){
    contactForm.addEventListener("submit", function (event){
        event.preventDefault();
        const userName =document.getElementById("name").value.trim();
        if (userName === "") {
            formMessage.textContent = "Please enter your name.";
        } else{
            formMessage.textContent = "Thank You," + userName + "Your message has been received."
            contactForm.reset();
        }
    })
} 

