# Portafolio de Diovanny Ledesma

Portafolio técnico personal, hecho a mano en HTML, CSS y JavaScript. Una sola página adaptable a celular y computadora. La primera versión será pequeña; TypeScript y los filtros de proyectos quedan para más adelante.

## Estructura

- `index.html`: vacío. Aquí escribirás la estructura.
- `css/paleta.css`: variables de color listas para reutilizar.
- `css/estilos.css`: vacío. Aquí escribirás el diseño.
- `js/menu.js`: vacío. Aquí programarás el menú móvil.
- `docs/BRANDING.md`: guía visual acordada.
- `assets/imagenes/`: espacio para capturas y recursos.

Abre esta carpeta completa en VS Code. No necesitas instalar dependencias para empezar.

## Contenido

**Inicio.** Tu nombre y una presentación breve: «Soy auxiliar de informática y docente de Informática y Robótica. Trabajo en soporte técnico y desarrollo proyectos de datos y monitoreo para mi HomeLab». El botón «Ver proyectos» lleva a Proyectos.

**Proyectos.** Una tarjeta por trabajo: problema, aporte personal y estado. La lista puede crecer.
- **OrbeOps:** prototipo inicial propio; interfaz con ayuda de IA. Demo con datos simulados, no monitoreo en vivo.
- **HomeLab - Infraestructura de redes y videovigilancia:** proyecto personal en planificación. Diseñé la topología, el plano de canalización exterior y el presupuesto por fases para una red doméstica, cuatro cámaras IP y un servidor local con Proxmox. El objetivo es aprender administración de redes practicando VLAN, direccionamiento IP, DHCP, firewall y monitoreo. Implementación y pruebas pendientes; OrbeOps es el proyecto de software complementario.
- **Combustibles RD:** trabajo de cinco personas. Mi aporte fue limpiar los datos con pandas.
- **Validación de inventario:** comparé existencias físicas y digitales; encontré productos con stock en el sistema pero ausentes físicamente y productos vendidos sin registro.

**Perfil.** Descripción ampliada: Licenciatura en Informática en la UASD, docencia, soporte y mantenimiento de equipos, Microsoft 365 y Teams. Experiencia técnica: montaje y configuración de cámaras, colocación de tubería e identificación de cableado. NVR y Sonoff quedan como próximos aprendizajes, no como experiencia. El botón «Contacto» lleva al pie.

**Contacto.** Un solo pie con «Enviar correo» y «Ver LinkedIn». El correo lo elige Diovanny; no dejar un botón que apunte a una dirección inventada. LinkedIn: https://www.linkedin.com/in/diovanny-ledesma-403a57278/. WhatsApp queda fuera de esta versión.

## Cómo vamos a construirlo

1. **Primer reto:** escribe solo la sección de Inicio en HTML, con tu nombre como título principal y una introducción breve. Abre el archivo y confirma que el navegador muestra el texto.
2. Añade Proyectos, Perfil y el pie. Haz que todos los enlaces lleven a su sección; usa identificadores claros: inicio, proyectos, perfil y contacto.
3. Conecta primero la paleta y luego tus estilos. En vertical, usa una columna, textos breves y tarjetas compactas. En escritorio, menú visible arriba y tarjetas en columnas si hay espacio.
4. En pantallas estrechas, crea un botón «Menú» abajo a la derecha. El panel se abre hacia arriba con Inicio, Proyectos, Perfil y Contacto. Tras elegir una opción, se cierra y salta a la sección; Contacto lleva al pie. Comprueba que el botón no tape los enlaces del pie y que el menú se pueda usar con teclado.
