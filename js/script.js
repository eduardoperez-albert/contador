document.addEventListener("DOMContentLoaded", function() {
    let numero = document.getElementById("numero");
    let btnDecrementar = document.getElementById("btnDecrementar");
    let btnReiniciar = document.getElementById("btnReiniciar");
    let btnIncrementar = document.getElementById("btnIncrementar");

    let contador = 0;

    // Lista de colores que irán cambiando según el valor
    let colores = ["#42df4f", "#00E5FF", "#FFEA00", "#FF5722", "#E91E63", "#9C27B0", "#3F51B5"];

    // Función para actualizar el número en pantalla y su color
    let actualizarContador = function() {
        numero.textContent = contador;
        
        // Cambia de color de forma dinámica según el valor actual
        let indiceColor = Math.abs(contador) % colores.length;
        numero.style.color = colores[indiceColor];
    };

    // Evento para incrementar
    btnIncrementar.addEventListener("click", function() {
        contador++;
        actualizarContador();
    });

    // Evento para decrementar
    btnDecrementar.addEventListener("click", function() {
        contador--;
        actualizarContador();
    });

    // Evento para reiniciar
    btnReiniciar.addEventListener("click", function() {
        contador = 0;
        actualizarContador();
    });
});