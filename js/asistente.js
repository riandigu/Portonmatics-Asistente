

/* =========================================
   PORTÓNMATICS - ASISTENTE VIRTUAL
   Motor conversacional principal
========================================= */

const Asistente = (() => {

    // Estado general de la conversación
    let estado = {
        etapa: "inicio",
        historial: [],
        respuestas: {}
    };

    // Referencias a los elementos HTML
    const conversacion = document.getElementById("conversacion");
    const opciones = document.getElementById("opciones");

    // Mostrar un mensaje del asistente
    function mostrarMensaje(texto) {
        const mensaje = document.createElement("div");

        mensaje.className = "mensaje-asistente";
        mensaje.textContent = texto;

        conversacion.appendChild(mensaje);
    }

    // Mostrar alternativas seleccionables
    function mostrarOpciones(lista) {
        opciones.innerHTML = "";

        lista.forEach(opcion => {

            const boton = document.createElement("button");

            boton.type = "button";
            boton.className = "opcion-asistente";
            boton.textContent = opcion.texto;

            boton.addEventListener("click", () => {
                seleccionarOpcion(opcion);
            });

            opciones.appendChild(boton);
        });
    }

    // Registrar una selección
    function seleccionarOpcion(opcion) {

        estado.historial.push({
            etapa: estado.etapa,
            respuesta: opcion.texto
        });

        opciones.innerHTML = "";

        if (typeof opcion.accion === "function") {
            opcion.accion();
        }
    }

    // Pantalla inicial
    function iniciar() {

        estado.etapa = "inicio";

        mostrarMensaje(
            "¡Hola! Bienvenido a PortónMatics. ¿Qué necesitas resolver hoy?"
        );

        mostrarOpciones([
            {
                texto: "Portones y automatización",
                accion: () => iniciarServicio("portones")
            },
            {
                texto: "Seguridad y vigilancia",
                accion: () => iniciarServicio("seguridad")
            },
            {
                texto: "Otros servicios",
                accion: () => iniciarServicio("otros")
            }
        ]);
    }

    // Entrada a cada categoría

    // Entrada a cada categoría
    function iniciarServicio(servicio) {

        estado.etapa = servicio;
        estado.respuestas.servicio = servicio;

        const configuracion = Servicios[servicio];

        if (!configuracion) {
            mostrarMensaje("Estamos preparando este servicio. Pronto estará disponible.");
            mostrarOpciones([
                {
                    texto: "Volver al menú principal",
                    accion: () => volverInicio()
                }
            ]);
            return;
        }

        mostrarMensaje(configuracion.pregunta);

        mostrarOpciones(
            configuracion.opciones.map(opcion => ({
                texto: opcion.texto,
                accion: () => seleccionarDestino(opcion.destino)
            }))
        );
    }

    // Selección del recorrido correspondiente
   function seleccionarDestino(destino) {

    estado.etapa = destino;
    estado.respuestas.destino = destino;

    const configuracion = Servicios[destino];

    if (!configuracion) {
        mostrarMensaje("Estamos preparando este servicio. Pronto estará disponible.");

        mostrarOpciones([
            {
                texto: "Volver al menú principal",
                accion: () => volverInicio()
            }
        ]);
        return;
    }

    mostrarMensaje(configuracion.pregunta);

    mostrarOpciones(
        configuracion.opciones.map(opcion => ({
            texto: opcion.texto,
            accion: () => seleccionarDestino(opcion.destino)
        }))
    );
}
    // Regresar al inicio
    function volverInicio() {

        conversacion.innerHTML = "";
        opciones.innerHTML = "";

        estado = {
            etapa: "inicio",
            historial: [],
            respuestas: {}
        };

        iniciar();
    }

    // Inicialización pública
    return {
        iniciar,
        volverInicio
    };

})();

// Iniciar el asistente cuando el documento esté listo
document.addEventListener("DOMContentLoaded", () => {
    Asistente.iniciar();
});
