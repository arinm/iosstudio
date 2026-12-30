---
title: El atajo del fondo de pantalla no funciona en iPhone
description: ¿La automatización pregunta cada vez, no cambia el fondo o da error? Busca el síntoma y su solución para iOS 26 e iOS 27.
label: El atajo del fondo no funciona
h1: El atajo para cambiar el fondo no funciona: cómo arreglarlo
slug: guias/atajo-fondo-de-pantalla-no-funciona
updated: 2026-12-24
---

Lo primero es ejecutar el atajo a mano: ábrelo en la app **Atajos** y toca el botón **▶**. Si el fondo cambia, las acciones están bien y el fallo está en la automatización. Si no cambia, el problema está en las acciones. Después busca tu síntoma aquí abajo.

## Me pide confirmación cada mañana

Hay dos ajustes distintos, y los dos tienen que estar bien.

- **Mostrar previsualización sigue activada.** Abre las opciones de la acción **Establecer foto como fondo de pantalla** y desactiva **Mostrar previsualización**. Es, con diferencia, la causa más frecuente.
- **La automatización está puesta para preguntar antes.** En iOS 26, abre la automatización y elige **Ejecutar inmediatamente** en lugar de **Ejecutar tras confirmar**.

## «No se pueden establecer fotos en el fondo de pantalla seleccionado»

Atajos solo puede sustituir un fondo hecho con una foto normal. Si el actual es de Fotos aleatorias, Live Photo, Tiempo, Astronomía o de color liso, se queda ahí.

1. Abre **Fotos** y elige cualquier foto normal.
2. Toca **Compartir**, luego **Usar de fondo de pantalla** y después **Añadir**.
3. Vuelve a ejecutar el atajo.

Solo hace falta una vez. A partir de entonces, el atajo va sustituyendo esa foto.

## Se ejecuta, pero el fondo no cambia

- **Las dos acciones están en el orden equivocado.** **Generar fondo de hoy** va primero y **Establecer foto como fondo de pantalla** justo debajo.
- **No hay ninguna imagen conectada.** La segunda acción debe mencionar el resultado de la primera. Si el campo de la imagen está vacío, borra la acción y añádela otra vez debajo de la primera.
- **Apunta a la pantalla que no es.** Toca el destino en **Establecer foto como fondo de pantalla** y comprueba que está elegida **Pantalla de bloqueo**.
- **Estás mirando otra pantalla de bloqueo.** Si tienes varias y un modo de concentración alterna entre ellas, el atajo solo cambia la que está en uso en ese momento.

## A mano funciona, pero por la mañana no

- **La automatización está desactivada.** En iOS 27, toca la **flecha** del activador y comprueba que **Automatización** está activada. En iOS 26, abre la pestaña **Automatización** y revisa la propia entrada.
- **Se repite los días que no son.** Comprueba que en **Repetir** pone todos los días y no un solo día de la semana.
- **El móvil estaba apagado o acababa de reiniciarse.** Tras un reinicio, el iPhone mantiene tus datos bloqueados hasta que introduces el código una vez. Si se actualizó por la noche, puede que falle la primera mañana.
- **El activador es por ubicación.** Necesita que esté activado **Ajustes → Privacidad y seguridad → Localización → Servicios del sistema → Automatización de avisos y atajos**.

## No encuentro la acción

- La acción que pone la imagen se llama **Establecer foto como fondo de pantalla**. La que se llama **Alternar entre fondos de pantalla** solo cambia entre pantallas de bloqueo que ya tienes.
- **Generar fondo de hoy** aparece cuando has instalado [Lock Screen Studio](app-store) y la has abierto una vez.

## El fondo cambia, pero el contenido está mal

- **Faltan eventos:** abre **Ajustes → Privacidad y seguridad → Calendarios** y da a la app **Acceso total**. Si tampoco salen en la app Calendario, es que la cuenta no sincroniza: mira [Google Calendar y Outlook en la pantalla de bloqueo](google-outlook).
- **Faltan recordatorios:** lo mismo, en **Ajustes → Privacidad y seguridad → Recordatorios**.
- **Sale con otra plantilla:** abre la app y mira cuál está marcada para la automatización.
- **Sale lo de ayer:** el atajo no se ha ejecutado hoy. Revisa el apartado anterior.

## ¿Sigue sin ir?

Borra la automatización y créala de nuevo con [la guía paso a paso](automation). Son unos dos minutos, y suele ser más rápido que buscar el interruptor que está mal.

## Preguntas

::faq

### ¿El fondo puede actualizarse varias veces al día?

Sí. Crea una segunda automatización con otra hora, o con otro activador, como un modo de concentración o la alarma.

### ¿Consume mucha batería?

No. Dibuja una imagen y termina. No queda nada en segundo plano el resto del día.

### ¿Por qué la app no cambia el fondo ella sola?

Apple no deja que ninguna app ponga tu fondo de pantalla. Atajos es la única forma de hacerlo sin tocar nada, y por eso forma parte de la configuración.

::end
