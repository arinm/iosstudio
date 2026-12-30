---
title: Cambiar el fondo del iPhone automáticamente cada día
description: Una automatización de Atajos crea un fondo nuevo cada mañana y lo pone sin preguntar. Todos los pasos para iOS 26 y para iOS 27.
label: Cambiar el fondo automáticamente
h1: Fondo de pantalla que cambia solo cada mañana en el iPhone
slug: guias/cambiar-fondo-de-pantalla-automaticamente
updated: 2026-12-24
---

El iPhone puede ponerte cada mañana un fondo nuevo en la pantalla de bloqueo sin que toques nada, con los eventos y las tareas del día ya escritos. Se configura una sola vez en **Atajos**, la app gratuita de Apple, y se tarda unos dos minutos.

::clip

## Qué necesitas

- La app **Atajos**, que viene en todos los iPhone. Si la borraste, está gratis en el App Store.
- [Lock Screen Studio](app-store), que aporta la acción que dibuja el fondo: **Generar fondo de hoy**. Funciona con las plantillas gratuitas.
- Una **foto normal** como fondo actual de la pantalla de bloqueo. Atajos no puede sustituir un fondo de Fotos aleatorias, Live Photo, Tiempo, Astronomía ni de color liso. Pon una foto cualquiera una vez y a partir de ahí se encarga la automatización.

## En iOS 27

1. Abre la app **Atajos**.
2. Toca **+** (Nuevo atajo). Si primero sale un cuadro «Describir un atajo», toca **Editar** arriba a la derecha para ir al editor manual.
3. En la lista de acciones de abajo, toca **Automatización**. La lista pasa a mostrar solo los activadores, agrupados en **Rutina diaria**, **Ubicación** y demás.
4. Elige **Momento del día**, dentro de **Rutina diaria**. Toca la palabra **Tiempo** en azul, pon por ejemplo las **7:00** y toca la **flecha** de al lado para comprobar que en **Repetir** pone **Cada día**.
5. Añade la acción **Generar fondo de hoy**. Búscala y elige la fila con el icono de Lock Screen Studio.
6. Añade justo debajo **Establecer foto como fondo de pantalla**, con **Pantalla de bloqueo** como destino. Toma la imagen del paso anterior.
7. **Este paso no te lo saltes:** abre las opciones de esa acción y desactiva **Mostrar previsualización**. Si se queda activada, iOS te pedirá confirmar el fondo nuevo cada mañana.
8. Toca la **flecha** del activador. Deja **Automatización** activada y comprueba que la opción **Notificaciones** esté desactivada, para que no te avise todos los días.
9. Toca **Atrás**. No hay botón de guardar: los cambios se aplican sobre la marcha.

> **¿Te cansa el cuadro «Describir un atajo»?** En **Ajustes → Apps → Atajos → Pantalla inicial de los atajos → Editor** puedes dejar el editor como opción predeterminada.

## En iOS 26

1. Abre la app **Atajos**.
2. Toca la pestaña **Automatización** de abajo y después **Nueva automatización** (o **+** arriba a la derecha si ya tienes alguna).
3. Elige **Momento del día**, pon una hora como las **7:00** y, en **Repetir**, comprueba que está marcado **Diariamente**.
4. Elige **Ejecutar inmediatamente**. La opción por defecto, **Ejecutar tras confirmar**, te haría aprobarlo cada mañana.
5. Añade la acción **Generar fondo de hoy** y, justo debajo, **Establecer foto como fondo de pantalla**, con **Pantalla de bloqueo** como destino.
6. Abre las opciones de **Establecer foto como fondo de pantalla** y desactiva **Mostrar previsualización**. Luego guarda.

## Comprueba que funciona

No hace falta esperar a mañana. Abre el atajo, toca el botón **▶** para ejecutarlo ya y bloquea el iPhone: el fondo nuevo debería estar ahí.

Si no está, las cuatro causas más habituales son que **Mostrar previsualización** siga activada, que el fondo actual no sea una foto normal, que las dos acciones estén en el orden equivocado y que la automatización pida confirmación. En [el atajo del fondo de pantalla no funciona](troubleshooting) las repasamos una a una.

## Otras horas y otros activadores

Las mismas dos acciones sirven con cualquier activador de Atajos:

- **Alarma → Se detiene:** paras la alarma, coges el móvil y la pantalla de bloqueo ya está renovada.
- **Al activarse un modo de concentración:** un fondo de trabajo cuando empieza tu modo Trabajo.
- **Al llegar a un sitio:** tus reuniones en pantalla según entras en la oficina. Las automatizaciones por ubicación necesitan que esté activado **Ajustes → Privacidad y seguridad → Localización → Servicios del sistema → Automatización de avisos y atajos**.
- **Puesta del sol:** elige **Momento del día** y luego **Puesta del sol**, para un fondo más oscuro por la tarde.
- **Una segunda hora:** añade otra a mediodía si tus planes de la tarde suelen cambiar.

## ¿Solo quieres que vayan cambiando tus fotos?

Si no necesitas eventos ni tareas, iOS lo hace por sí solo. Mantén pulsada la pantalla de bloqueo, toca **+**, elige **Fotos aleatorias** y escoge las fotos y la frecuencia: al tocar, al bloquear, cada hora o cada día.

Las dos cosas no pueden ir en la misma pantalla de bloqueo, porque Atajos no sustituye un fondo de Fotos aleatorias. Ten dos pantallas de bloqueo distintas y alterna entre ellas cuando quieras.

## Preguntas

::faq

### ¿Funciona con el iPhone bloqueado?

Sí. Con Ejecutar inmediatamente en iOS 26, o con Automatización activada y Mostrar previsualización desactivada en iOS 27, el fondo cambia mientras el móvil descansa en la mesilla.

### ¿Gasta mucha batería?

No. La automatización tarda unos segundos, una vez al día. Entre medias no se queda nada abierto.

### ¿Puede una app cambiar el fondo sin Atajos?

No. iOS no deja que ninguna app ponga el fondo de pantalla por su cuenta. Atajos es de Apple y es la única que puede, por eso la automatización se hace ahí.

### ¿Hace falta suscripción para el cambio diario?

No. La automatización es gratis con las plantillas gratuitas. Pro añade más plantillas, fondos y colores.

### ¿Y si reinicio el iPhone por la noche?

Desbloquéalo una vez antes de la hora de la automatización. Tras un reinicio, el iPhone mantiene cerrados el calendario y las fotos hasta el primer desbloqueo.

::end
