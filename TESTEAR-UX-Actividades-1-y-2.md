# Testear UX — ITR Wiki
**Grupo:** Silva, Chorolque, Chaparro, Onores

Prototipo analizado: el código de ITR Wiki (React + Vite), con 8 pantallas: Inicio, Apuntes, Apunte, Redactar una nota, Subir apuntes, Contribuí a los demás, Acceder y Crear cuenta.

**Contexto del colegio:** el ITR es un colegio técnico de **7 años**. De 1° a 3° año todos cursan el ciclo básico. A partir de 4° año cada alumno elige una orientación: **P = Programación** o **M = Mecánica**. Por eso no hay divisiones "A" y "B" como en otros colegios.

---

## Actividad 1 – Validación de flujos y navegación

### Técnica: recorrido cognitivo (Cognitive Walkthrough)

Recorrimos el prototipo poniéndonos en el lugar de un alumno que entra por primera vez. Hicimos tres tareas:

1. **Encontrar un apunte y descargarlo** (Inicio → Apuntes → Apunte → Descargar).
2. **Subir un apunte propio** (Sube tus apuntes → completar → Subir).
3. **Crear una cuenta e iniciar sesión** (Crear cuenta → Acceder).

En cada pantalla nos hicimos las tres preguntas de la consigna:
- ¿El usuario sabe qué hacer en cada pantalla?
- ¿Los botones o mensajes guían correctamente?
- ¿Qué pasos generan confusión o dudas?

### Marcado de elementos

🟢 **Verde = claro** · 🔴 **Rojo = necesita revisión**

| Pantalla | 🟢 Elementos claros | 🔴 Elementos a revisar |
|---|---|---|
| **Header (todas las pantallas)** | Logo que vuelve al inicio. Links "Acceder" y "Crear Cuenta" bien ubicados arriba a la derecha. Barra de botones siempre visible. | El buscador no hace nada: no tiene botón y no muestra resultados. Los botones de la barra no marcan en qué sección estás. "Contribuí a los demás" no explica qué se hace ahí. |
| **Inicio** | Botón circular "Explorar todos los apuntes", grande y central. | "División: P" y "División: M" llevan a la misma página que "Explorar", así que no filtran nada. Solo dice "P" y "M": un alumno de 1° a 3° o alguien nuevo no sabe que son Programación y Mecánica. No hay acceso para el ciclo básico (1° a 3°), que no tiene orientación. Las áreas clickeables son `div`, así que no se pueden usar con el teclado. |
| **Apuntes** | La tarjeta "Destacado de la semana" tiene una descripción completa y atractiva. | El banner dice "P/M TODOS LOS APUNTES Y NOTAS" (es críptico). Las tarjetas secundarias solo dicen "TEXTO". No hay filtros por materia, año o división. Nada indica que las tarjetas se pueden clickear. |
| **Apunte** | Autor, cantidad de colaboradores, puntaje (4.9/5) y "Verificado por la comunidad", que generan confianza. La lista de puntos resume bien el contenido. | El título dice "TITULO CUALQUIERA". Los dos botones laterales ("Ver" y "Descargar") tienen el mismo ícono y solo se distinguen por el tooltip. Además no abren ni descargan nada, aunque los PDF ya están en `public/archivos`. No hay botón para volver. Todas Las Palabras Con Mayúscula cansan la lectura. |
| **Redactar una nota** | Formulario ordenado: Título → División / Materia → Contenido. Los placeholders tienen ejemplos ("Ej: Física - Cinemática"). | No tiene campo "Año" (Subir sí lo tiene). "Publicar" no da ninguna confirmación. No hay vista previa. Se puede redactar sin haber iniciado sesión. |
| **Subir apuntes** | Indica los formatos y el tamaño permitidos ("PDF, Word o imagen, máx. 10 MB"). Los botones Subir/Cancelar tienen colores distintos (amarillo = acción principal, gris = secundaria). | La zona "Arrastrá tu archivo acá" y el botón "Elegir archivo" no funcionan. No tiene campo "Materia" (Redactar sí lo tiene). La lista de años llega hasta 6° y falta 7°. Se puede elegir "División P/M" con 1° a 3° año, que no tienen orientación. "Cancelar" no vuelve a ningún lado. No hay mensaje de éxito ni de error. |
| **Contribuí a los demás** | Cuatro tarjetas con ícono, título y una frase que explica cada forma de ayudar. Lista de "Apuntes que necesitan ayuda" con etiquetas. | Ningún botón lleva a ningún lado ("Ver apuntes", "Proponer cambio", etc.). Las filas de la lista no se pueden clickear. |
| **Acceder** | Formulario corto. Link a "Crear cuenta" para quien no tiene usuario. | Usuario y contraseña ya vienen escritos, lo que confunde. "¿Olvidaste tu contraseña?" es texto, no un link. "Entrar" no da ninguna respuesta. |
| **Crear cuenta** | Orden lógico de los campos. División y año se eligen con listas (evita errores de escritura). | Los campos vienen rellenados con datos de ejemplo. La lista dice "División P / M" sin aclarar que son Programación y Mecánica. Falta 7° año. Un alumno de 1° a 3° está obligado a elegir P o M aunque todavía no tiene orientación. No hay validaciones (por ejemplo, contraseñas que no coinciden o email inválido). |

### Tabla de observaciones

| Pantalla / Paso | Qué se entiende bien | Qué confunde | Propuesta de mejora |
|---|---|---|---|
| **1. Inicio – elegir por dónde empezar** | El botón "Explorar todos los apuntes" es la acción más visible. | División P y M no filtran: las tres opciones llevan al mismo lugar. Solo dicen "P" y "M", sin aclarar la orientación. Los alumnos de 1° a 3° no tienen dónde entrar. | Renombrar a **"P – Programación"** y **"M – Mecánica"** con el subtítulo "4° a 7° año". Agregar un acceso **"Ciclo básico (1° a 3°)"**. Que cada opción lleve a `/apuntes?division=P`, `M` o `basico` y filtre la lista. |
| **2. Header – buscar un apunte** | El buscador está en el centro y se reconoce por la lupa. | Al escribir y apretar Enter no pasa nada. | Conectar el buscador a la página de Apuntes y mostrar resultados por título o materia. Si no hay resultados, mostrar el mensaje "No encontramos apuntes con esa palabra". |
| **3. Apuntes – elegir un apunte** | El destacado de la semana se entiende y llama la atención. | Las tarjetas dicen "TEXTO". El banner "P/M" no se entiende. No hay forma de filtrar. | Completar las tarjetas con título, materia y puntaje. Cambiar el banner por "Todos los apuntes". Agregar filtros de División, Año y Materia. Poner `cursor: pointer` y un efecto *hover* en las tarjetas. |
| **4. Apunte – leer y descargar** | La información de confianza (autor, reseñas, verificado). | El título es de relleno. Los dos íconos son iguales y no funcionan. No hay forma de volver. | Poner el título real. Usar dos botones con texto: "👁 Ver apunte" y "⬇ Descargar PDF", enlazados a los archivos de `public/archivos`. Agregar el recorrido "Inicio › Apuntes › Algoritmos" arriba (*breadcrumb*). Usar mayúscula solo al inicio de las oraciones. |
| **5. Subir apunte – cargar un archivo** | Aclara los formatos y el tamaño máximo permitidos. | No se puede elegir un archivo. Falta "Materia". Falta 7° año. Deja elegir P/M para 1° a 3°. No hay confirmación. | Usar un `<input type="file">` real y mostrar el nombre del archivo elegido. Agregar el campo Materia y el 7° año. Elegir primero el año: si es 1° a 3°, la división queda en "Ciclo básico"; si es 4° a 7°, se elige "Programación" o "Mecánica". Al subir, mostrar "¡Tu apunte se subió! Lo va a revisar la comunidad". "Cancelar" vuelve a Apuntes. |
| **6. Redactar nota – publicar** | Los campos están bien ordenados y tienen ejemplos. | No tiene "Año", no hay vista previa y no confirma la publicación. | Unificar los campos con Subir (División, Año y Materia en los dos). Agregar un botón "Vista previa" y un mensaje de éxito al publicar. |
| **7. Contribuir – elegir cómo ayudar** | Las cuatro opciones se entienden rápido. | Los botones no llevan a ningún lado. | Conectar cada botón: "Ver apuntes" → `/apuntes`, "Agregar ejercicios" → `/subir`, "Proponer cambio" → `/redactar`. Que cada fila de "necesitan ayuda" abra su apunte. |
| **8. Crear cuenta / Acceder** | Formularios cortos con links cruzados entre los dos. | Vienen con datos escritos. No hay validación ni respuesta al apretar el botón. En Crear cuenta faltan 7° año y el ciclo básico. | Cambiar los valores por *placeholders* vacíos. Usar la misma lógica de año → orientación que en Subir apunte (1° a 3° = ciclo básico; 4° a 7° = Programación o Mecánica). Mostrar errores debajo de cada campo ("Las contraseñas no coinciden"). Convertir "¿Olvidaste tu contraseña?" en link. Después de entrar, mostrar el nombre del usuario en el header. |

**Conclusión Actividad 1:** la estructura y la estética del sitio se entienden bien. Lo más grave es que muchos botones **parecen funcionar pero no hacen nada** (buscador, división P/M, descargar, subir archivo, botones de Contribuir). Eso rompe la confianza del usuario, porque hace clic y no recibe ninguna respuesta. La prioridad es que cada acción tenga un destino y un mensaje de confirmación.

---

## Actividad 2 – Simulación: presentación al equipo técnico

**Objetivo:** fortalecer la comunicación profesional y justificar decisiones de diseño.

**Roles en la simulación:**
- **Equipo de diseño UX:** presenta la persona, el recorrido de uso y las mejoras (Silva y Chorolque).
- **Equipo técnico:** hace preguntas sobre viabilidad, recursos e impacto en desarrollo (Chaparro y Onores).

*(Los roles se pueden intercambiar.)*

### 1. Persona principal

| | |
|---|---|
| **Nombre** | Martina Gómez |
| **Edad** | 16 años |
| **Curso** | 4° año, División P (orientación Programación). Es su primer año con materias de la orientación. |
| **Dispositivos** | Celular (uso principal) y la compu del colegio |
| **Situación** | Tiene un parcial de Algoritmos la semana que viene y faltó a dos clases. |
| **Objetivo** | Conseguir rápido un apunte confiable de su materia y su año, y descargarlo para estudiar desde el celular. |
| **Frustraciones** | Los apuntes están desparramados en grupos de WhatsApp. No sabe cuáles están bien. Pierde tiempo buscando. |
| **Motivaciones** | Aprobar sin estrés. Si el sitio le sirve, quiere devolver el favor subiendo sus propios resúmenes. |
| **Frase** | *"No quiero leer 20 apuntes, quiero el bueno."* |

**Persona secundaria:** Tomás, 7° año, División M (Mecánica). Está en su último año, ya pasó por casi todas las materias y quiere subir sus apuntes y corregir los de otros.

### 2. Recorrido de uso (User Journey Map) – Martina

| Etapa | 1. Descubre | 2. Busca | 3. Elige | 4. Usa el apunte | 5. Contribuye |
|---|---|---|---|---|---|
| **Qué hace** | Un compañero le pasa el link de ITR Wiki. Entra desde el celular. | Toca "División P" o escribe "Algoritmos" en el buscador. | Mira el listado de apuntes y abre el destacado. | Lee el resumen y quiere ver o descargar el PDF. | Al aprobar, quiere dejar una reseña o subir su resumen. |
| **Qué piensa** | "¿Esto es del colegio? ¿Es confiable?" | "¿Dónde están los de 4° año?" | "¿Cuál de todos es el mejor?" | "Necesito tenerlo en el celu para el colectivo." | "Me ayudó, quiero devolver el favor." |
| **Emoción** | 🙂 Curiosa | 😕 Confundida | 😐 Dudosa | 😠 Frustrada | 😐 Desmotivada |
| **Punto de dolor** | — | P y M no filtran y el buscador no responde. | Las tarjetas dicen "TEXTO" y no hay filtros. | Los botones de descarga no funcionan y los íconos son iguales. | Los botones de Contribuir no llevan a ningún lado, la zona de subir archivo no funciona y no hay confirmación. |
| **Oportunidad** | Mostrar en el inicio qué es ITR Wiki y cuántos apuntes hay. | Filtros reales y un buscador funcional. | Tarjetas con materia, año y puntaje. | Botones "Ver" y "Descargar" con texto y funcionando. | Conectar los botones y mostrar un mensaje de agradecimiento al subir. |

### 3. Problemas detectados y mejoras priorizadas

Usamos una **matriz de impacto / esfuerzo**: primero lo que más ayuda al usuario y menos cuesta desarrollar.

| Prioridad | Problema | Mejora | Impacto en el usuario | Esfuerzo de desarrollo |
|---|---|---|---|---|
| **1 – Urgente** | Los botones de descarga no funcionan y los íconos son iguales. | Enlazar los PDF de `public/archivos` y ponerles texto ("Ver" / "Descargar"). | Alto: es el objetivo principal del sitio. | Bajo (un `<a href download>`). |
| **2 – Urgente** | División P/M no filtra, no dice qué significa y deja afuera al ciclo básico. | Filtrar por "P – Programación", "M – Mecánica" y "Ciclo básico (1° a 3°)". | Alto | Bajo/Medio (parámetro en la URL y un `filter`). |
| **2b – Urgente** | Los formularios llegan hasta 6° año y dejan elegir P/M en 1° a 3°. | Agregar 7° año. Si el año es 1° a 3°, la división queda en "Ciclo básico" automáticamente. | Medio: evita apuntes mal clasificados. | Muy bajo |
| **3 – Urgente** | Contenido de relleno ("TEXTO", "TITULO CUALQUIERA"). | Cargar datos reales desde un archivo `apuntes.js` o JSON. | Alto: sin esto no se puede elegir. | Bajo |
| **4 – Importante** | El buscador no hace nada. | Buscar por título o materia sobre la lista de apuntes. | Alto | Medio |
| **5 – Importante** | Botones de Contribuir sin destino. | Conectarlos con `navigate()` a las páginas que ya existen. | Medio | Muy bajo |
| **6 – Importante** | Formularios sin confirmación ni validación, y campos que no coinciden entre Subir y Redactar. | Mensajes de éxito y error. Mismos campos (División, Año, Materia) en los dos formularios. | Medio | Bajo |
| **7 – Deseable** | Subir archivo no funciona de verdad. | Input de archivo real (primero solo visual; después, guardado en un servidor). | Medio | Alto (necesita backend). |
| **8 – Deseable** | Login y registro de mentira. | Autenticación real. | Medio | Alto (necesita backend y base de datos). |

### 4. Guion de la simulación (preguntas del equipo técnico)

**Diseño UX (presentación, unos 3 minutos):**
> "Nuestra usuaria principal es Martina, de 4° año. Su objetivo es encontrar y descargar un apunte confiable en pocos minutos. En el recorrido vimos que se frustra en los pasos 2, 3 y 4: los filtros no funcionan, las tarjetas no tienen información y la descarga no responde. Por eso proponemos priorizar tres cambios: descargas funcionando, filtros por división y datos reales en las tarjetas."

**Equipo técnico:** *¿Es viable hacer funcionar la descarga ya?*
> **UX:** Sí. Los PDF ya están en la carpeta `public/archivos`, así que solo hay que convertir los botones en links con el atributo `download`. Es un cambio de minutos y resuelve el objetivo principal de la usuaria.

**Equipo técnico:** *Para filtrar por división y buscar, ¿necesitamos una base de datos?*
> **UX:** Para el prototipo no. Podemos guardar los apuntes en un archivo `apuntes.js` con título, materia, año y división, y filtrar con JavaScript. Más adelante, si el sitio crece, se puede pasar a una base de datos sin cambiar el diseño.

**Equipo técnico:** *¿Cuánto tiempo y cuántas personas lleva?*
> **UX:** Las prioridades 1 a 6 son solo de *frontend* (React), así que las podemos hacer nosotros cuatro en una o dos clases repartiéndonos las pantallas. La 7 y la 8 necesitan un servidor, por eso las dejamos como "deseables" para una segunda etapa.

**Equipo técnico:** *¿Por qué no hacer primero el login, si todo sitio lo tiene?*
> **UX:** Porque Martina no necesita cuenta para leer y descargar, que es lo que más se usa. Pedir login al principio la haría abandonar. Lo que sí conviene es pedir cuenta solo para subir o redactar, así sabemos quién es el autor.

**Equipo técnico:** *Si cambiamos los íconos por botones con texto, ¿no rompe el diseño lateral?*
> **UX:** No: mantenemos la columna lateral y solo agregamos el texto debajo del ícono. Así conservamos la estética y el usuario entiende la diferencia sin tener que pasar el mouse. En el celular no existe el *hover*, así que el tooltip ni se vería.

**Equipo técnico:** *¿Qué impacto tiene unificar los formularios de Subir y Redactar?*
> **UX:** Es positivo para desarrollo: podemos crear un solo componente de campos (División, Año, Materia) y reutilizarlo en las dos pantallas. Menos código y menos errores, y el usuario ve siempre lo mismo.

**Cierre (acuerdo del equipo):**
> Se implementan primero las prioridades 1, 2 y 3 (descarga, filtros y datos reales), después de la 4 a la 6, y el backend (subida real y login) queda para la siguiente etapa.
