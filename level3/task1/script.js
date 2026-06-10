
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const dots   = document.querySelectorAll(".dot");


function goToSlide(index) {
  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");

 
  currentSlide = (index + slides.length) % slides.length;

  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}


function changeSlide(direction) {
  goToSlide(currentSlide + direction);
}


setInterval(function () {
  goToSlide(currentSlide + 1);
}, 3000);



function openLightbox(imgSrc, title) {
  document.getElementById("lightboxImg").src    = imgSrc;
  document.getElementById("lightboxTitle").textContent = title;
  document.getElementById("lightbox").classList.add("open");
}


function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
}