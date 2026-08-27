
const boton = document.getElementById("sorpresa");
const consola = document.getElementById("consola");
const salida = document.getElementById("salida");

boton.addEventListener("click", function () {

    consola.classList.remove("oculto");

    salida.innerHTML = "";

    let contador = 0;

    const intervalo = setInterval(function () {

        const linea = document.createElement("div");

        linea.textContent = "¡Feliz cumpleaños!";

        salida.appendChild(linea);

        contador++;

        /*
         * Simulamos el while(true),
         * pero lo detenemos después de varias líneas
         * para no saturar el navegador.
         */
        if (contador >= 15) {

            clearInterval(intervalo);

            const final = document.createElement("div");

            final.innerHTML = "<br> MUCHO EXITO TE QUEREMOS ";

            salida.appendChild(final);

        }

    }, 300);

    boton.textContent = " EJECUTANDO";

});

