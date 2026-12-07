/* =========================================================
   CURSO · 
   ---------------------------------------------------------
   Cliente:   Universidad Central
   Insumo:    ../insumos/ (DI, figuras, medios, preguntas; ver insumos/LEEME.md)
   Preset visual: ucentral  (ver instituciones/ucentral/INSTITUCION.md)
   Versión template: hibrida

   Maqueta vacía (KIT-002): las pantallas de fuente/contenido/ traen la
   estructura y lo fijo de Universidad Central, y todo texto del curso es un
   hueco data-ova-hueco que se llena con el texto literal del DI. La foto
   de portada también es un hueco hasta que llegue la del curso.
   ========================================================= */

module.exports = {

  brand: {
    // Logo PNG blanco del cliente sobre el azul del menú (D14). Con el menú contraído y en
    // celular va la flor sola. En la versión «clara» la piel pone el logo sobre un bloque azul.
    // Sin nombre: el motor lo escribiría al lado del logo, que ya lo trae.
    name: '',
    sub:  '',
    logo:       'assets/img/logos/uc-logo-menu.png',
    logoMobile: 'assets/img/logos/uc-logo-flor.png',
  },

  course: {
    code:             '',
    name:             'Fundamentos y alineación estratégica',
    subtitle:         'Dirección de Proyectos',
    duration:         '',
    iso:              '',
    licencia:         '',
    preset:           'ucentral',
    pdf:              '',
    portadaFullBleed: true,
  },

  /* TEXTOS DE LA INTERFAZ · lo que el motor pinta fuera del contenido del curso. `voz` es el tratamiento
     (tú o usted) de los textos que escribe el motor, como los de Relacionar (KIT-016). Es la voz de
     instituciones/ucentral/catalogo.json; tests/voz-curso.test.js avisa si se separan. */
  textos: {
    voz: 'usted',
  },

  /* MENÚ · la estructura RED:
       - `tipo: 'especial'`  → secciones estructurales que tiene todo trayecto
                               (inicio, contenido, introducción, conclusión,
                               evaluación, glosario, referencias, créditos). Icono, no número.
       - `tipo: 'tema'`      → contenido temático, numerado 1, 2, 3…
     Las `secciones` con `ancla` aparecen en el menú como sub-ítems y bajan a la
     `.uc-seccion` con ese `id` (único en todo el curso). */
  menu: [
    { id: 'portada',      titulo: 'Inicio',                  tipo: 'especial', icon: 'mdi:home-outline' },
    { id: 'temario',      titulo: 'Contenido del trayecto', tipo: 'especial', icon: 'mdi:map-outline' },

    /* «¿Qué va a lograr en este trayecto?»: fila de la tabla de «Contenido del trayecto» del Word, bajo
       «Introducción». Entra como sección de la introducción, igual que en los cursos de Andina. */
    { id: 'introduccion', titulo: 'Introducción',            tipo: 'especial', icon: 'mdi:information-variant',
      secciones: [ { titulo: '¿Qué va a lograr en este trayecto?', ancla: 'que-va-a-lograr' } ] },

    /* Los temas, sus títulos y las secciones de cada pantalla salen del DI (/ova-auditar-insumos
       y /ova-maquetar): «Tema 1» y «Tema 2» solo marcan el lugar. */
    { id: 'tema1',        titulo: 'Estructura del equipo de proyecto', tipo: 'tema',
      secciones: [
        { titulo: 'Tipos de roles en proyectos', ancla: 'tema1-1' },
        { titulo: 'Perfiles y competencias requeridas', ancla: 'tema1-2' },
        { titulo: 'Criterios de selección de integrantes', ancla: 'tema1-3' },
      ] },
    { id: 'tema2',        titulo: 'Conformación inicial del equipo', tipo: 'tema',
      secciones: [
        { titulo: 'Dimensionamiento del equipo', ancla: 'tema2-1' },
        { titulo: 'Complementariedad de competencias', ancla: 'tema2-2' },
        { titulo: 'Criterios de idoneidad, calidad y eficiencia', ancla: 'tema2-3' },
      ] },
    { id: 'tema3',        titulo: 'Fundamentos de la dirección de proyectos', tipo: 'tema',
      secciones: [
        { titulo: 'Conceptos básicos y ciclo de vida', ancla: 'tema3-1' },
        { titulo: 'Proyectos, programas y portafolios', ancla: 'tema3-2' },
        { titulo: 'Creación de valor y alineación estratégica', ancla: 'tema3-3' },
      ] },
    { id: 'tema4',        titulo: 'Estándares y enfoques de gestión', tipo: 'tema',
      secciones: [
        { titulo: 'PMBOK, ISO 21502 y PRINCE2', ancla: 'tema4-1' },
        { titulo: 'Enfoques predictivos, ágiles e híbridos', ancla: 'tema4-2' },
        { titulo: 'Selección del enfoque de gestión', ancla: 'tema4-3' },
      ] },
    { id: 'tema5',        titulo: 'Definición inicial del proyecto', tipo: 'tema',
      secciones: [
        { titulo: 'Identificación de la oportunidad', ancla: 'tema5-1' },
        { titulo: 'Alcance preliminar y objetivos SMART', ancla: 'tema5-2' },
        { titulo: 'Análisis de viabilidad', ancla: 'tema5-3' },
      ] },
    { id: 'tema6',        titulo: 'Formalización del proyecto', tipo: 'tema',
      secciones: [
        { titulo: 'Acta de constitución', ancla: 'tema6-1' },
        { titulo: 'Identificación de interesados', ancla: 'tema6-2' },
        { titulo: 'Roles y responsabilidades iniciales', ancla: 'tema6-3' },
      ] },

    /* Conclusión y Glosario: ocultos por defecto, como en las otras instituciones de la RED.
       Sus pantallas siguen en contenido/; para mostrarlas, quite el // de su línea. */
    // { id: 'conclusion',   titulo: 'Conclusión',              tipo: 'especial', icon: 'mdi:flag-outline' },
    // { id: 'evaluacion',   titulo: 'Evaluación',              tipo: 'especial', icon: 'mdi:clipboard-check-outline' },
    // { id: 'glosario',     titulo: 'Glosario',                tipo: 'especial', icon: 'mdi:book-open-variant-outline' },
    { id: 'referencias',  titulo: 'Referencias',             tipo: 'especial', icon: 'mdi:bookmark-outline' },
    /* Créditos: pantalla propia después de Referencias (KIT-018), con los cargos y las personas de la
       sección «Créditos» del Word. */
    { id: 'creditos',     titulo: 'Créditos',                tipo: 'especial', icon: 'mdi:account-group-outline' },
  ],

  /* REFERENCIAS · APA literal del DI §Referencias. Estilo de la línea: autor y año sin
     negrilla, título de la obra en cursiva, URL en texto sin hipervínculo. */
  referencias: [],

  creditos: {
    institucion: 'Universidad Central',
  },
};
