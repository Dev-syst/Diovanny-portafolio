// 01. Datos de proyectos

const proyectos = {
    // OrbeOps
    orbeops: {
        titulo: "OrbeOps",

        descripcion: "Proyecto de software actualmente en desarrollo, orientado a centralizar la monitorización, administración y automatización de recursos tecnológicos.",

        participacion: "Responsable del diseño, planificación y desarrollo del proyecto, incluyendo la definición de su arquitectura y funcionalidades.",

        objetivos: "Centralizar la gestión de dispositivos, detectar incidencias, automatizar procesos e incorporar inteligencia artificial como herramienta de asistencia técnica.",

        tecnologias: "Tecnologías previstas: C++, Python, HTML, CSS y JavaScript.",

        resultados: "Prototipo interactivo del frontend desarrollado, con panel de monitorización, mapa de red, gestión visual de dispositivos y alertas mediante datos simulados. Pendiente de integración con el backend y los servicios de monitorización real.",
        // Imágenes de OrbeOps
        imagenes: [
            {
                ruta: "assets/imagenes/orbeops/resumen.webp",
                descripcion: "Panel de monitorización con datos simulados."
            },
            {
                ruta: "assets/imagenes/orbeops/mapa-red.webp",
                descripcion: "Representación de la topología de red."
            },
            {
                ruta: "assets/imagenes/orbeops/dispositivos.webp",
                descripcion: "Inventario y estado de los dispositivos."
            },
            {
                ruta: "assets/imagenes/orbeops/alertas.webp",
                descripcion: "Registro de alertas e incidencias simuladas."
            }
        ]
    },

    // Combustibles RD
    combustiblesrd: {
        titulo: "Combustibles RD",

        descripcion: "Proyecto colaborativo de procesamiento y análisis de datos relacionados con los combustibles en la República Dominicana, orientado a transformar información original en datos organizados y adecuados para su posterior análisis.",

        participacion: "Responsable del proceso de limpieza y preparación de datos mediante Python y la biblioteca Pandas, contribuyendo a mejorar la calidad y organización de la información utilizada por el equipo.",

        objetivos: "Preparar un conjunto de datos consistente y estructurado que facilite el análisis de información relacionada con los combustibles.",

        tecnologias: "Python, biblioteca Pandas y técnicas de limpieza, transformación y procesamiento de datos.",

        resultados: "Obtención de datos procesados y organizados para facilitar las siguientes etapas del análisis realizado por el equipo.",

        imagenes:[
            {
                ruta: "assets/imagenes/combustiblesrd/normalizacion.webp",
                descripcion: "Normalización de encabezados sobre una copia de los datos."
            },
            {
                ruta: "assets/imagenes/combustiblesrd/duplicados-ipc.webp",
                descripcion: "387 duplicados exactos eliminados, según la salida del notebook."
            },
            {
                ruta: "assets/imagenes/combustiblesrd/anomalias-glp.webp",
                descripcion: "Cinco registros identificados para revisión, sin modificar precios."
            },
            {
                ruta: "assets/imagenes/combustiblesrd/validacion.webp",
                descripcion: "Diez archivos procesados y exportados con verificación de estructura."
            }
        ]
    },

    // Home Lab
    homelab: {
        titulo: "Home Lab",

        descripcion: "Proyecto personal actualmente en desarrollo, enfocado en el diseño e implementación progresiva de una infraestructura tecnológica doméstica.",

        participacion: "Responsable del diseño de la infraestructura, planificación de la topología de red, selección de equipos y definición de las fases de implementación.",

        objetivos: "Centralizar la administración de redes, gestionar el tráfico, implementar servicios locales y establecer un sistema de videovigilancia IP.",

        tecnologias: "Redes LAN, VLAN, Ethernet, PoE, servidores locales y videovigilancia IP.",

        resultados: "Proyecto en fase de planificación y desarrollo. Actualmente se trabaja en el diseño de la infraestructura, selección de componentes y documentación técnica.",

        imagenes:[
            {
                ruta: "assets/imagenes/homelab/arquitectura-v2.webp",
                descripcion: "Arquitectura conceptual desde el router hasta las redes y servicios locales."
            },
            {
                ruta: "assets/imagenes/homelab/redes-v2.webp",
                descripcion: "Segmentación propuesta entre hogar, invitados y gestión cableada."
            },
            {
                ruta: "assets/imagenes/homelab/servidor-v2.webp",
                descripcion: "Arquitectura de software prevista: Proxmox, Ubuntu Server y servicios locales."
            },
            {
                ruta: "assets/imagenes/homelab/cctv-v2.webp",
                descripcion: "Esquema conceptual de videovigilancia IP y NVR PoE, sin ubicaciones privadas."
            },
            {
                ruta: "assets/imagenes/homelab/fases-v2.webp",
                descripcion: "Plan actualizado de ejecución por fases: red, servidor y CCTV."
            }
        ]
    }
};


// 02. Elementos HTML

const modal = document.querySelector("#modal-proyecto");
const cerrarModal = document.querySelector("#cerrar-modal");
const botonesProyecto = document.querySelectorAll("[data-proyecto]");

// Campos y controles
const tituloProyecto = document.querySelector("#titulo-proyecto");
const descripcionProyecto = document.querySelector("#descripcion-proyecto");
const participacionProyecto = document.querySelector("#participacion-proyecto");
const objetivosProyecto = document.querySelector("#objetivos-proyecto");
const tecnologiasProyecto = document.querySelector("#tecnologias-proyecto");
const resultadosProyecto = document.querySelector("#resultados-proyecto");
const imagenProyecto = document.querySelector(".evidencia-proyecto img");
const evidenciaProyecto = document.querySelector(".evidencia-proyecto");
const descripcionImagen = document.querySelector("#descripcion-imagen");
const controlesGaleria = document.querySelector("#controles-galeria");
const contadorImagenes = document.querySelector("#contador-imagenes");
const imagenAnterior = document.querySelector("#imagen-anterior");
const imagenSiguiente = document.querySelector("#imagen-siguiente");

// Estado de la galería
let imagenesActuales = [];
let indiceActual = 0;


// 03. Proyecto seleccionado

botonesProyecto.forEach((boton) => {
    boton.addEventListener("click", () => {

        const identificador = boton.dataset.proyecto;
        const proyecto = proyectos[identificador];

        // Validar proyecto
        if (!proyecto) {
            return;
        }


        // 04. Contenido del modal

        tituloProyecto.textContent = proyecto.titulo;
        descripcionProyecto.textContent = proyecto.descripcion;
        participacionProyecto.textContent = proyecto.participacion;
        objetivosProyecto.textContent = proyecto.objetivos;
        tecnologiasProyecto.textContent = proyecto.tecnologias;
        resultadosProyecto.textContent = proyecto.resultados;


        // 05. Evidencias

        imagenesActuales = proyecto.imagenes;
        indiceActual = 0;

        // Visibilidad de la galería
        evidenciaProyecto.hidden = imagenesActuales.length === 0;
        controlesGaleria.hidden = imagenesActuales.length <= 1;

        if (imagenesActuales.length > 0) {
            actualizarGaleria();
        }


        // 06. Abrir modal

        modal.showModal();

    });
});


// 07. Cerrar modal

cerrarModal.addEventListener("click", () => {
    modal.close();
});

// Actualizar imagen

function actualizarGaleria() {
    const imagen = imagenesActuales[indiceActual];

    imagenProyecto.src = imagen.ruta;
    imagenProyecto.alt = imagen.descripcion;
    descripcionImagen.textContent = imagen.descripcion;

    contadorImagenes.textContent =
        `${indiceActual + 1} / ${imagenesActuales.length}`;
}


// Navegación de galería
function moverGaleria(paso) {
    if (imagenesActuales.length === 0) return;

    indiceActual += paso;

    if (indiceActual >= imagenesActuales.length) {
        indiceActual = 0;
    } else if (indiceActual < 0) {
        indiceActual = imagenesActuales.length - 1;
    }

    actualizarGaleria();
}

// Flechas de navegación
imagenSiguiente.addEventListener("click", () => moverGaleria(1));
imagenAnterior.addEventListener("click", () => moverGaleria(-1));
