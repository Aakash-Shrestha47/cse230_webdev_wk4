let slideIndex = 1;
let slideTimer;

showSlides(slideIndex);
startAutoSlide();

// Next/prev controls
function plusSlides(n) {
  clearInterval(slideTimer);
  showSlides(slideIndex += n);
  startAutoSlide();
}

// Dot controls
function currentSlide(n) {
  clearInterval(slideTimer);
  showSlides(slideIndex = n);
  startAutoSlide();
}

function showSlides(n) {
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");

  if (n > slides.length) { slideIndex = 1; }
  if (n < 1) { slideIndex = slides.length; }

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  for (let i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }

  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].className += " active";
}

// Auto advance every 4 seconds
function startAutoSlide() {
  slideTimer = setInterval(() => {
    showSlides(slideIndex += 1);
  }, 4000);
}