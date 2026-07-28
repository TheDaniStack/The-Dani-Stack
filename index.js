//year
const year = document.querySelector(".year");
const currentDate = new Date();
year.textContent = currentDate.getFullYear();

//view project
const viewProject = document.querySelector(".view-projects");
const projects = document.querySelector("#projects");
//contact
const contact = document.querySelector("#contact")
const contactMe = document.querySelector(".contact-me");

//all nav links
const allNavLinks = document.querySelectorAll("nav a");



//scrolling to projects
viewProject.addEventListener("click", () => {
    projects.scrollIntoView({
        behavior: "smooth"
    });
});

contactMe.addEventListener("click", () => {
    contact.scrollIntoView({
        behavior: "smooth"
    });
});


//scroll animation
const reveals = document.querySelectorAll(".reveal")
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add("active");
            //testing 
            observe.unobserve(entry.target);
        };
    });
});

reveals.forEach(element => {
    observer.observe(element);
})

// Active navigation link

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

const navObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            navLinks.forEach(link => {
                link.classList.remove("active");
            });

            document
            .querySelector(`nav a[href="#${entry.target.id}"]`)
            .classList.add("active");

        }

    });

}, {
    threshold: 0.3
});


sections.forEach(section => {
    navObserver.observe(section);
});

// themes
const themeBtn =  document.querySelector(".theme-btn");
const body = document.querySelector("body");

//sun icon
const sunFill = document.querySelector("#sunFill");

themeBtn.addEventListener("click", () => {
    body.classList.toggle("light-mode");

    //conditon
    if(body.classList.contains("light-mode")){
        sunFill.classList.remove("bi-sun-fill");
        sunFill.classList.add("bi-moon-fill");

        //local storage
        localStorage.setItem("theme", "light");
    }else{
        sunFill.classList.remove("bi-moon-fill");
        sunFill.classList.add("bi-sun-fill");

        //local storage same
        localStorage.setItem("theme", "dark")
    }
});

//add load theme 
function loadTheme(){
    const savedTheme = localStorage.getItem("theme");
    
    //condition
    if(savedTheme === "light"){
        body.classList.add("light-mode");

        sunFill.classList.remove("bi-sun-fill");
        sunFill.classList.add("bi-moon-fill");
    }
    else if(savedTheme === "dark"){
        body.classList.remove("light-mode");

        sunFill.classList.remove("bi-moon-fill");
        sunFill.classList.add("bi-sun-fill");
    }
}
loadTheme()

//hamburger
const hamburgerBtn = document.querySelector(".hamburger");

const navMenu = document.querySelector(".hamBurger");

//hambuger icon
const hamburgerIcon = document.querySelector("#hamburger-icon");

allNavLinks.forEach(link => {

    link.addEventListener("click", (event) => {

        navMenu.classList.remove("hamDown");

        hamburgerIcon.classList.remove("bi-x-lg");
        hamburgerIcon.classList.add("bi-list");

        //scroll behaviour
        event.preventDefault();
        const targetSection = document.querySelector(link.getAttribute("href"));

        targetSection.scrollIntoView({
            behavior: "smooth"
        })

    });

});

hamburgerBtn.addEventListener("click", () => {
    navMenu.classList.toggle("hamDown");

    //conditions
    if(navMenu.classList.contains("hamDown")){
        hamburgerIcon.classList.remove("bi-list");
        hamburgerIcon.classList.add("bi-x-lg")
    }else{
        hamburgerIcon.classList.remove("bi-x-lg");
        hamburgerIcon.classList.add("bi-list");
    }
});

