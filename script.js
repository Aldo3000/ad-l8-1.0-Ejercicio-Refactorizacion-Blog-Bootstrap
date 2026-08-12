const form = document.getElementById("contactForm");
const alert = document.getElementById("successAlert");

form.addEventListener("submit", function(event) {

  event.preventDefault();

  alert.classList.remove("d-none");

  form.reset();

});