/* SCROLL REVEAL ANIMATION */

window.addEventListener("scroll", reveal);


const form = document.getElementById("contactForm");
const msg = document.getElementById("successMsg");

form.addEventListener("submit", function(e){

e.preventDefault();

msg.innerText = "Message sent successfully!";

form.reset();

});


function reveal(){

var reveals = document.querySelectorAll(".reveal");

for(var i = 0; i < reveals.length; i++){

var windowHeight = window.innerHeight;
var elementTop = reveals[i].getBoundingClientRect().top;
var elementVisible = 120;

if(elementTop < windowHeight - elementVisible){

reveals[i].classList.add("active");

}

}

}