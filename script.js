function toggleMenu(){

var menu = document.getElementById("navMenu");

if(menu.style.display === "block"){
menu.style.display = "none";
}else{
menu.style.display = "block";
}

}

let slides = document.querySelectorAll(".slide");

let index = 0;

function showSlides(){

slides.forEach(slide => slide.classList.remove("active"));

index++;

if(index > slides.length){
index = 1;
}

slides[index - 1].classList.add("active");

setTimeout(showSlides,4000);

}

showSlides();