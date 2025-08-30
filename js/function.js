const carousel = document.querySelector(".carousel");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let offset = 0;
const cardWidth = 310; // ancho tarjeta + gap

nextBtn.addEventListener("click", () => {
  if (offset > -(carousel.scrollWidth - carousel.parentElement.offsetWidth)) {
    offset -= cardWidth;
    carousel.style.transform = `translateX(${offset}px)`;
  }
});

prevBtn.addEventListener("click", () => {
  if (offset < 0) {
    offset += cardWidth;
    carousel.style.transform = `translateX(${offset}px)`;
  }
});

// formulario
(function() {
    emailjs.init("TU_USER_ID"); // tu userID de EmailJS
  })();

  function enviarCorreo(e) {
    e.preventDefault();

    emailjs.sendForm("service_xxx", "template_xxx", e.target)
      .then(() => {
        alert("Mensaje enviado con éxito ✅");
      }, (error) => {
        alert("Error ❌: " + JSON.stringify(error));
      });
  }