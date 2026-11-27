// Datos de ejemplo del prototipo. Más adelante esto puede venir de una base de datos.

export const DIVISIONES = {
  basico: { corto: "Ciclo básico", largo: "Ciclo básico (1° a 3° año)" },
  P: { corto: "P – Programación", largo: "División P – Programación (4° a 7° año)" },
  M: { corto: "M – Mecánica", largo: "División M – Mecánica (4° a 7° año)" },
};

export const ANIOS = [1, 2, 3, 4, 5, 6, 7];

// De 1° a 3° todos cursan el ciclo básico; desde 4° se elige P o M.
export function divisionesPorAnio(anio) {
  return Number(anio) <= 3 ? ["basico"] : ["P", "M"];
}

export const apuntes = [
  {
    id: "algoritmos",
    titulo: "Algoritmos y estructuras de datos: la guía de supervivencia",
    materia: "Algoritmos y Estructuras de Datos",
    division: "P",
    anio: 5,
    resumen:
      "Punteros, listas enlazadas y árboles binarios explicados sin rodeos, con esquemas visuales, código comentado línea por línea y la resolución de los ejercicios más tramposos de los últimos tres finales.",
    intro:
      "¿Los punteros, la recursividad y los árboles binarios te están haciendo dudar? Esta materia suele ser el primer gran filtro, y este apunte colaborativo se convirtió en el salvavidas de la comunidad para aprobarla sin estrés.",
    puntos: [
      ["Teoría al grano", "complejidad algorítmica (notación Big O) con ejemplos prácticos y cotidianos."],
      ["Visualización de memoria", "esquemas paso a paso de cómo se enlazan los nodos en listas, pilas y colas."],
      ["Árboles y grafos sin misterios", "recorridos BFS y DFS, árboles binarios de búsqueda y Dijkstra con analogías visuales."],
      ["Código comentado línea por línea", "ejemplos listos para probar que explican el porqué de cada condición."],
      ["Resolución de exámenes finales", "los casos borde de los parciales y finales de los últimos tres años."],
    ],
    autor: "@DevMateo",
    colaboradores: 12,
    editado: "hace 4 días",
    puntaje: 4.9,
    resenas: 342,
    verificado: true,
    archivos: {
      ver: "/archivos/algoritmos-guia.pdf",
      descargar: "/archivos/algoritmos-finales.pdf",
    },
  },
  {
    id: "programacion-web",
    titulo: "Programación web: HTML y CSS desde cero",
    materia: "Programación Web",
    division: "P",
    anio: 4,
    resumen:
      "Tu primera página web paso a paso: etiquetas, formularios, Flexbox y diseño adaptable para celular.",
    intro:
      "Ideal para quien recién empieza la orientación. Arranca por la estructura de una página y termina con un sitio completo y adaptable.",
    puntos: [
      ["Estructura HTML", "etiquetas semánticas, enlaces, imágenes y formularios."],
      ["CSS práctico", "selectores, colores, tipografías y el modelo de caja."],
      ["Flexbox", "cómo alinear y distribuir elementos sin sufrir."],
    ],
    autor: "@luli.codea",
    colaboradores: 3,
    editado: "hace 2 semanas",
    puntaje: 4.6,
    resenas: 58,
    verificado: false,
    archivos: null,
  },
  {
    id: "electronica-analogica",
    titulo: "Electrónica analógica: diodos y transistores",
    materia: "Electrónica Analógica",
    division: "P",
    anio: 6,
    resumen:
      "Curvas características, polarización y circuitos típicos con ejercicios resueltos.",
    intro:
      "Resumen de los temas que más se toman en los parciales, con circuitos dibujados y resueltos paso a paso.",
    puntos: [
      ["Diodos", "funcionamiento, rectificadores y diodo Zener."],
      ["Transistores", "polarización y transistor como llave."],
    ],
    autor: "@nico_volt",
    colaboradores: 1,
    editado: "hace 1 mes",
    puntaje: 4.2,
    resenas: 17,
    verificado: false,
    archivos: null,
  },
  {
    id: "dibujo-tecnico",
    titulo: "Dibujo técnico: vistas y acotaciones",
    materia: "Dibujo Técnico",
    division: "M",
    anio: 4,
    resumen:
      "Cómo sacar las tres vistas de una pieza, acotar según norma IRAM y no perder puntos por detalles.",
    intro:
      "Guía con láminas de ejemplo y los errores más comunes que marcan los profes al corregir.",
    puntos: [
      ["Vistas", "sistema ISO-E, vista frontal, superior y lateral."],
      ["Acotación", "reglas básicas y cómo ubicar las cotas."],
      ["Cortes", "cuándo usar un corte y cómo rayarlo."],
    ],
    autor: "@agus.tornero",
    colaboradores: 5,
    editado: "hace 1 semana",
    puntaje: 4.7,
    resenas: 96,
    verificado: true,
    archivos: null,
  },
  {
    id: "materiales",
    titulo: "Tecnología de los materiales: aceros y tratamientos térmicos",
    materia: "Tecnología de los Materiales",
    division: "M",
    anio: 5,
    resumen:
      "Diagrama hierro-carbono, temple, revenido y recocido explicados con ejemplos del taller.",
    intro:
      "Todo lo que necesitás para entender por qué una pieza se templa o se recuece, con cuadros comparativos.",
    puntos: [
      ["Diagrama hierro-carbono", "fases y temperaturas clave."],
      ["Tratamientos térmicos", "temple, revenido y recocido."],
    ],
    autor: "@fran_mec",
    colaboradores: 2,
    editado: "hace 3 semanas",
    puntaje: 4.4,
    resenas: 31,
    verificado: false,
    archivos: null,
  },
  {
    id: "matematica-1",
    titulo: "Matemática de 1° año: ecuaciones y funciones",
    materia: "Matemática",
    division: "basico",
    anio: 1,
    resumen:
      "Ecuaciones de primer grado, función lineal y gráficos, con ejercicios para practicar antes de la prueba.",
    intro:
      "Pensado para quienes recién entran al colegio. Cada tema tiene un ejemplo resuelto y ejercicios con respuesta.",
    puntos: [
      ["Ecuaciones", "despeje paso a paso y verificación."],
      ["Función lineal", "pendiente, ordenada al origen y gráfico."],
    ],
    autor: "@profe_sofi",
    colaboradores: 8,
    editado: "hace 5 días",
    puntaje: 4.8,
    resenas: 120,
    verificado: true,
    archivos: null,
  },
  {
    id: "fisica-2",
    titulo: "Física de 2° año: cinemática",
    materia: "Física",
    division: "basico",
    anio: 2,
    resumen:
      "MRU y MRUV con gráficos, fórmulas y problemas resueltos de los trabajos prácticos.",
    intro:
      "Resumen corto para repasar antes de la evaluación, con un cuadro de fórmulas al final.",
    puntos: [
      ["MRU", "velocidad constante y gráfico posición-tiempo."],
      ["MRUV", "aceleración, caída libre y tiro vertical."],
    ],
    autor: "@juanchi",
    colaboradores: 2,
    editado: "hace 2 meses",
    puntaje: 4.3,
    resenas: 40,
    verificado: false,
    archivos: null,
  },
];

export function buscarApunte(id) {
  return apuntes.find((a) => a.id === id);
}
