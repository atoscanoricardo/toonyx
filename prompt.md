Desarrolla un plan detallado y código base para una aplicación web llamada 'Creador de Historietas Animadas' dirigida a niños, que permita crear cómics interactivos con audio y animaciones. La app debe usar frameworks modernos como Nuxtjs y vuetify para la interfaz de usuario, combinado con librerías como Web Audio API para grabación de audio, SpeechRecognition para transcripción de voz, con un canvas editable ya sea de libreria o el elemento html y animaciones de personajes, y Anime.js para sincronización de labios y gestos. Evita usar solo HTML/CSS/JS puro; prioriza estructuras modulares y componentes reutilizables como paginas, componentes y layouts.
Características principales:

Editor de historietas: Una interfaz drag-and-drop para crear paneles o viñetas secuenciales, donde se puedan agregar personajes, fondos y texto.
Grabación y procesamiento de audio: Permitir grabar audio desde el micrófono, transcribir el audio a texto usando Speech-to-Text (como Web Speech API), y generar timestamps para cada palabra o fonema en el texto.
Creación de personajes: Generar rostros genéricos con ojos, nariz y boca. La boca debe sincronizarse con el audio reproducido: al reproducir, la boca se anima según los fonemas (por ejemplo, formas de boca para vocales como 'A', 'O', 'E' basadas en timestamps).
Cuerpo y cabeza personalizables: Los personajes usan un rig simple (esqueleto) para articular movimientos de brazos, piernas y cabeza. El cuerpo debe ser editable (cambiar colores, ropa, accesorios). La cabeza varia por personaje, pero el rostro base es genérico.
Fondos y paisajes: Permitir subir imágenes personalizadas para fondos, o usar una galería predefinida para mantenerlo ligero y no sobrecargar el rendimiento.
Reproducción animada: Al reproducir la historieta, sincronizar audio con animaciones: boca moviéndose, gestos simples en el cuerpo, y transiciones entre paneles.
Editor de timeline (canales con línea de tiempo estilo flash macromedia, para crear las reglas y cuadriculas se puede utilizar canvas tambien preferiblemente dado que no existe un componente vuetify que lo haga): Agregar un componente de timeline similar a Macromedia Flash, con canales (tracks) para elementos como audio por personaje, animaciones del rig, diálogos transcritos y efectos. Incluir una línea de tiempo horizontal con un cursor (playhead) draggable que permita adelantar o retroceder la reproducción. El timeline debe mostrar marcas de tiempo basadas en los timestamps del audio, permitiendo editar la duración y posición de elementos en los canales. No usar waveforms simples; enfocarse en una vista de capas editables con scrubbing interactivo para previsualizar la animación en tiempo real.

Características adicionales:

Soporte para múltiples personajes por panel, cada uno con su audio independiente y canal dedicado en el timeline.
Análisis de emociones en el texto para agregar expresiones faciales automáticas (e.g., sonrisa para palabras positivas), visibles y editables en el timeline.
Exportar la historieta como video MP4 o imagen secuencial, renderizando la timeline completa.
Interfaz amigable para niños: botones grandes, colores vivos, y modo tutorial, incluyendo controles intuitivos para el timeline (e.g., zoom en la línea de tiempo).
Integración opcional con IA para generar sugerencias de diálogos o imágenes de fondos.
Modo offline básico usando localStorage para guardar proyectos, incluyendo el estado del timeline.

Proporciona:

Un diagrama o descripción de la arquitectura de la app (componentes nuxt, estado), incluyendo el componente TimelineEditor integrado con el PanelEditor y AudioRecorder.
Consideraciones de rendimiento, accesibilidad y compatibilidad con navegadores modernos, asegurando que el timeline sea responsivo y no consuma exceso de recursos.

Asegúrate de que el código sea seguro para niños, sin requerir cuentas o datos personales innecesarios.
