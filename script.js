// Mobile menu

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
if(navLinks.style.display === "flex"){
navLinks.style.display = "none";
} else {
navLinks.style.display = "flex";
}
});


// Smooth scrolling

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener("click", function(e){
e.preventDefault();

document.querySelector(this.getAttribute("href"))
.scrollIntoView({
behavior:"smooth"
});

});
});


// Back to top button

const topBtn = document.getElementById("topBtn");

window.onscroll = function(){

if(document.body.scrollTop > 300 || document.documentElement.scrollTop > 300){
topBtn.style.display = "block";
}else{
topBtn.style.display = "none";
}

};

topBtn.onclick = function(){
window.scrollTo({
top:0,
behavior:"smooth"
});
};