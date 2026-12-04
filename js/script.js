// Archivo JS para la página principal - Mirko Rafaele
$(document).ready(function () {
  // Fecha objetivo del estreno
  const fechaEstreno = new Date(2026, 11, 18, 0, 0, 0).getTime();

  function actualizarContador() {
    const ahora = new Date().getTime();
    const diferencia = fechaEstreno - ahora;

    if (diferencia <= 0) {
      $("#contador-estreno").text("¡La película ya se estrenó en cines!");
      return;
    }

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    // Actualiza el texto del contador usando jQuery
    $("#contador-estreno").html(
        '<span class="num-reloj">' + dias + '</span>d : ' +
        '<span class="num-reloj">' + horas + '</span>h : ' +
        '<span class="num-reloj">' + minutos + '</span>m : ' +
        '<span class="num-reloj">' + segundos + '</span>s'
    );
  }

  actualizarContador();
  setInterval(actualizarContador, 1000);

  // Activación del plugin al hacer clic en el botón
  $("#btn-alerta-estreno").on("click", function () {
    if (typeof Swal !== "undefined") {
      Swal.fire({
        title: "¡Estreno en Diciembre!",
        text: "Revisa la sección de Preventa para ver horarios y funciones.",
        icon: "info",
        confirmButtonText: "Entendido"
      });
    } else {
      alert("¡Estreno en Diciembre! Revisa la sección de Preventa.");
    }
  });
});