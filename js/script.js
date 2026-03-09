// SMOOTH SCROLL

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({
behavior: "smooth"
});

});

});


// MOBILE MENU

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const closeMenu = document.querySelector(".close-menu");

hamburger.addEventListener("click", () => {

navMenu.classList.add("active");

});

closeMenu.addEventListener("click", () => {

navMenu.classList.remove("active");

});


const form = document.getElementById("contact-form");
const popup = document.getElementById("success-popup");
const closeBtn = document.getElementById("close-popup");

form.addEventListener("submit", async function(e){

e.preventDefault();

const data = new FormData(form);

const response = await fetch(form.action,{
method:form.method,
body:data,
headers:{
'Accept':'application/json'
}
});

if(response.ok){

popup.classList.add("active");

form.reset();

}

});

closeBtn.addEventListener("click", function(){
popup.classList.remove("active");
});
