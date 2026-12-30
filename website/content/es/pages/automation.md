---
title: Cómo cambiar el fondo del iPhone automáticamente cada día
description: Crea en Atajos una automatización que genera un fondo de pantalla nuevo cada mañana y lo pone sin preguntar. Pasos para iOS 26 y iOS 27.
label: Cambiar el fondo automáticamente
h1: Cómo cambiar el fondo de pantalla del iPhone automáticamente cada mañana
slug: guias/cambiar-fondo-de-pantalla-automaticamente
updated: 2026-12-24
---

Tu iPhone puede poner solo un fondo nuevo en la pantalla de bloqueo cada mañana, ya con los eventos y pendientes de hoy. Lo configuras una vez en la app gratuita **Atajos** de Apple, en unos dos minutos.

::clip

## Qué necesitas

- La app **Atajos**, que viene en todos los iPhone. Si la borraste, está gratis en el App Store.
- [Lock Screen Studio](app-store), que agrega la acción que dibuja el fondo: **Generar fondo de hoy**. Funciona con las plantillas gratis.
- Una **foto normal** como fondo actual de la pantalla de bloqueo. Atajos no puede reemplazar un fondo de Fotos aleatorias, Live Photo, Clima, Astronomía o color liso. Pon una foto normal una vez y la automatización se encarga del resto.

## En iOS 27

1. Abre la app **Atajos**.
2. Toca **+** (Nuevo atajo). Si primero se abre un cuadro de "Describir un atajo", toca **Editar** arriba a la derecha para pasar al editor manual.
3. En la lista de acciones de abajo, toca **Automatización**. La lista se reduce a los activadores, agrupados en **Rutina diaria**, **Ubicación** y demás.
4. Elige **Hora del día**, dentro de **Rutina diaria**. Toca la palabra azul **Hora** y pon algo como **7:00 a.m.**; luego toca la **flecha** de al lado para revisar que **Repetir** diga **Cada día**.
5. Agrega la acción **Generar fondo de hoy**. Búscala y elige la fila con el ícono de Lock Screen Studio.
6. Agrega **Establecer foto como fondo de pantalla** justo debajo, con **Pantalla bloqueada** como destino. Toma la imagen del paso anterior.
7. **No te saltes este:** abre las opciones de esa acción y desactiva **Mostrar vista previa**. Si la dejas activada, iOS te pide confirmar el fondo nuevo todas las mañanas.
8. Toca la **flecha** del activador. Deja **Automatización** activada y comprueba que **Notificar** esté desactivado, para que no se anuncie cada mañana.
9. Toca **Atrás**. No hay botón para guardar: los cambios se aplican mientras los haces.

> **¿Te cansa el cuadro de "Describir un atajo"?** En **Configuración → Apps → Atajos → Pantalla inicial de los atajos → Editor** puedes dejar el editor como opción predeterminada.

## En iOS 26

1. Abre la app **Atajos**.
2. Toca la pestaña **Automatización** de abajo y luego **Nueva automatización** (o **+** arriba a la derecha si ya tienes alguna).
3. Elige **Hora del día**, pon una hora como **7:00 a.m.** y en **Repetir** revisa que esté seleccionado **Diariamente**.
4. Elige **Ejecutar de inmediato**. La opción predeterminada, **Ejecutar después de confirmar**, te pediría aprobarla cada mañana.
5. Agrega la acción **Generar fondo de hoy** y luego **Establecer foto como fondo de pantalla** justo debajo, con **Pantalla bloqueada** como destino.
6. Abre las opciones de **Establecer foto como fondo de pantalla** y desactiva **Mostrar vista previa**. Después guarda.

## Revisa que funcione

No tienes que esperar hasta mañana. Abre el atajo y toca el botón **▶** para ejecutarlo ahora, y bloquea el iPhone: el fondo nuevo ya debería estar ahí.

Si no está, las cuatro causas más comunes son que **Mostrar vista previa** siga activado, que el fondo actual no sea una foto normal, que las dos acciones estén en el orden equivocado o que la automatización esté configurada para preguntar antes. En [el atajo del fondo de pantalla no funciona](troubleshooting) las revisamos todas.

## Otras horas y activadores que vale la pena probar

Las mismas dos acciones sirven con cualquier activador de Atajos:

- **Alarma → Se detenga:** apagas la alarma y tomas el celular con la pantalla de bloqueo ya renovada.
- **Al activarse un Enfoque:** un fondo de trabajo cuando empieza tu enfoque de Trabajo.
- **Llegada:** tus reuniones en pantalla cuando entras a la oficina. Las automatizaciones de ubicación necesitan que actives **Configuración → Privacidad y seguridad → Localización → Servicios del sistema → Alertas y automatizaciones de Atajos**.
- **Atardecer:** elige **Hora del día** y luego **Atardecer**, para un fondo más oscuro en la tarde.
- **Una segunda hora:** agrega otra al mediodía si tus tardes suelen cambiar.

## ¿Solo quieres que cambien tus fotos?

Si no necesitas eventos ni pendientes, iOS puede hacerlo sin ayuda. Mantén presionada la pantalla de bloqueo, toca **+**, elige **Fotos aleatorias** y escoge las fotos y cada cuánto cambian: al tocar, al bloquear, cada hora o cada día.

Las dos cosas no se combinan en la misma pantalla de bloqueo, porque Atajos no puede reemplazar un fondo de Fotos aleatorias. Ten dos pantallas de bloqueo separadas y cambia entre ellas cuando quieras.

## Preguntas

::faq

### ¿Funciona con el iPhone bloqueado?

Sí. Con Ejecutar de inmediato en iOS 26, o con Automatización activada y Mostrar vista previa desactivado en iOS 27, el fondo cambia mientras el celular está en tu mesa de noche.

### ¿Gasta mucha batería?

No. La automatización corre unos segundos, una vez al día. No queda nada abierto mientras tanto.

### ¿Una app puede cambiar mi fondo sin Atajos?

No. iOS no deja que ninguna app ponga el fondo de pantalla por sí sola. Atajos es de Apple y es la única que puede, por eso la automatización vive ahí.

### ¿El cambio diario requiere suscripción?

No. La automatización es gratis con las plantillas gratis. Pro agrega más plantillas, fondos y colores.

### ¿Qué pasa si reinicio el iPhone en la noche?

Desbloquéalo una vez antes de la hora de la automatización. Después de un reinicio, el iPhone mantiene cerrados tu calendario y tus fotos hasta el primer desbloqueo.

::end
