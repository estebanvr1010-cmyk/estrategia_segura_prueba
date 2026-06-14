# Realizado por: Esteban Villa Ramirez

# Estrategia Segura - Sistema de Gestión FPQRS (Prueba Técnica) 

Este proyecto es una prueba técnica de maquetación front-end para el desarrollo de las vistas del sistema "Estrategia Segura", una plataforma para la radicación y gestión de Peticiones, Quejas, Reclamos y Sugerencias (FPQRS).

## 🚀 Tecnologías Utilizadas

Para el desarrollo de este proyecto se han respetado estrictamente las reglas definidas, utilizando únicamente las siguientes tecnologías base:

*   **HTML5 Semántico**: Uso de etiquetas correctas (`<nav>`, `<header>`, `<footer>`, `<main>`, `<section>`) para mejorar la accesibilidad y el SEO.
*   **CSS3 Puro y Variables Nativas**: Se utilizó CSS estándar con variables (`:root`) para mantener consistencia en los colores de la marca, además de crear elementos personalizados como el *Timeline* sin depender de librerías externas.
*   **Bootstrap 5.3.3**: Framework CSS utilizado para el sistema de grillas (Mobile First), componentes visuales (Cards, Modals, Navbar, Badges) y utilidades de espaciado.
*   **JavaScript Vanilla y jQuery (v3.7.1)**: Utilizados para la manipulación del DOM, validación asíncrona de formularios, peticiones AJAX (`$.ajax`) y simulación de la lógica de la aplicación (SPA behavior).
*   **FontAwesome (v6.4.0)**: Para la iconografía del sistema.
*   **Google Fonts (Inter)**: Para la tipografía principal, ofreciendo un aspecto limpio y moderno.

*(No se utilizaron frameworks pesados como React/Angular, ni Tailwind CSS, ni plantillas comerciales).*

## 📁 Árbol de Estructura del Proyecto

```text
estrategiasegura/
├── css/
│   └── styles.css          # Estilos personalizados, variables y Timeline.
├── js/
│   ├── auth.js             # Lógica de Inicio de Sesión y Registro.
│   ├── case-detail.js      # Lógica para agregar respuestas al Timeline.
│   ├── fpqrs.js            # Validación de radicación pública y lógica condicional.
│   ├── inbox.js            # Petición asíncrona de JSON, renderizado y búsqueda.
│   └── main.js             # Lógica global (Sidebar toggle, simulación de auth).
├── data/
│   └── casos.json          # Datos simulados de la bandeja (Simulación API).
├── img/                    # (Directorio preparado para assets gráficos).
├── index.html              # Vista 1: Login y Registro.
├── inbox.html              # Vista 2: Bandeja de Casos (Dashboard).
├── case-detail.html        # Vista 3: Detalle Completo del Caso.
├── fpqrs.html              # Vista 4: Formulario público de radicación.
├── setup.ps1               # Script original de 

proyecto.
```

## ⚙️ Instrucciones de Ejecución Local

Para visualizar correctamente todas las funcionalidades del proyecto, especialmente la carga de datos de la bandeja de entrada, siga estos pasos:

1.  **Descomprima el archivo .zip** en una carpeta de su computadora.
2.  **No abra los archivos HTML haciendo doble clic** directamente (protocolo `file://`). Esto se debe a que las políticas de seguridad de los navegadores modernos (CORS) bloquean las peticiones `fetch` o `$.ajax` a archivos `.json` locales.
3.  **Ejecute mediante un servidor local estático**:
    *   **Opción A (Visual Studio Code)**: Instale y use la extensión **"Live Server"**. Haga clic derecho sobre `index.html` y seleccione *"Open with Live Server"*.
    *   **Opción B (Node.js)**: Abra la terminal en la carpeta del proyecto y ejecute `npx serve` o `npx http-server`.
    *   **Opción C (Python)**: Ejecute `python -m http.server 8000` en la terminal.
4.  Abra su navegador en la URL proporcionada por el servidor (ej. `http://localhost:5500/index.html`).

## 🧠 Consideraciones Relevantes de la Implementación

*   **Fidelidad Visual y Diseño Responsive:** Se aplicó el enfoque *Mobile First*. Las grillas de Bootstrap se ajustan de formato apilado en móviles a columnas completas en Desktop. El *Sidebar* colapsable en móviles garantiza un óptimo aprovechamiento del espacio.
*   **Accesibilidad Básica:** Se incluyeron atributos como `role="tabpanel"`, validaciones visuales claras de error (`is-invalid`) y mensajes de *feedback* (`invalid-feedback`) para guiar a los usuarios. Los contrastes de colores fueron cuidadosamente seleccionados.
*   **Simulación de Persistencia (Storage):** Para simular un entorno de producción, al hacer "Login" se guarda un token y el correo del usuario en el `sessionStorage`. El archivo `main.js` verifica la existencia de este token para restringir el acceso a páginas privadas (`inbox.html` y `case-detail.html`).
*   **Manipulación Dinámica del DOM (Sin recargas):** 
    *   En `case-detail.html`, las respuestas agregadas se inyectan dinámicamente en el Timeline utilizando jQuery.
    *   En `inbox.html`, el buscador filtra el array en memoria obtenido desde `casos.json` y vuelve a renderizar la tabla de forma instantánea.
    *   En `fpqrs.html`, el campo de adjuntar evidencia tiene una transición nativa (con `.slideDown()`) y la simulación de radicación culmina en un componente Modal asíncrono controlado por JS.
