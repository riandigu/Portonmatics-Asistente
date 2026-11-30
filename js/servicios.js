
const Servicios = {

    portones: {
        pregunta: "¿Qué necesitas hacer con tu portón?",
        opciones: [
            { texto: "Fabricar e instalar un portón nuevo", destino: "nuevo" },
            { texto: "Reparar un portón existente", destino: "reparar" },
            { texto: "Automatizar un portón que ya tengo", destino: "automatizar" },
            { texto: "Modificar o ampliar un portón existente", destino: "modificar" }
        ]
    },

    nuevo: {
        pregunta: "¿Qué tipo de portón necesitas fabricar?",
        opciones: [
            { texto: "Portón corredera (deslizante)", destino: "nuevo_corredera" },
            { texto: "Portón batiente", destino: "nuevo_batiente" },
            { texto: "Portón autoportante", destino: "nuevo_autoportante" },
            { texto: "No estoy seguro, necesito orientación", destino: "nuevo_orientacion" }
        ]
    },

    nuevo_corredera: {
        pregunta: "¿Qué necesitas para tu proyecto de portón corredera?",
        opciones: [
            { texto: "Fabricación e instalación completa", destino: "corredera_completa" },
            { texto: "Solo fabricación del portón", destino: "corredera_fabricacion" },
            { texto: "Solo instalación", destino: "corredera_instalacion" },
            { texto: "Necesito asesoría técnica", destino: "corredera_asesoria" }
        ]
    },

    corredera_completa: {
        pregunta: "¿Qué material tienes pensado para tu portón?",
        opciones: [
            { texto: "Estructura metálica", destino: "corredera_metalica" },
            { texto: "Aluminio", destino: "corredera_aluminio" },
            { texto: "Madera con estructura metálica", destino: "corredera_madera" },
            { texto: "No lo tengo definido, necesito orientación", destino: "corredera_material_orientacion" }
        ]
    }

};
