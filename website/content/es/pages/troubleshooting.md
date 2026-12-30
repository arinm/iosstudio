---
title: El atajo para cambiar el fondo no funciona: soluciones
description: ¿Tu automatización del fondo pregunta cada vez, corre sin cambiar nada o marca error? Busca el síntoma y la solución, para iOS 26 y iOS 27.
label: El atajo del fondo no funciona
h1: ¿El atajo del fondo de pantalla no funciona? Cómo arreglarlo
slug: guias/atajo-fondo-de-pantalla-no-funciona
updated: 2026-12-24
---

Empieza por ejecutar el atajo a mano: ábrelo en la app **Atajos** y toca el botón **▶**. Si el fondo cambia, las acciones están bien y el problema está en la automatización. Si no cambia, el problema está en las acciones. Luego busca tu síntoma aquí abajo.

## Me pide confirmar cada mañana

Son dos ajustes distintos, y los dos tienen que estar bien.

- **Mostrar vista previa sigue activado.** Abre las opciones de la acción **Establecer foto como fondo de pantalla** y desactiva **Mostrar vista previa**. Es, por mucho, la causa más común.
- **La automatización está configurada para preguntar.** En iOS 26, abre la automatización y elige **Ejecutar de inmediato** en lugar de **Ejecutar después de confirmar**.

## "No se puede colocar fotos en el fondo de pantalla seleccionado"

Atajos solo puede reemplazar un fondo hecho con una foto normal. Si el actual es de Fotos aleatorias, Live Photo, Clima, Astronomía o color liso, ahí se detiene.

1. Abre **Fotos** y elige cualquier foto normal.
2. Toca **Compartir**, luego **Fondo de pantalla** y después **Agregar**.
3. Ejecuta el atajo otra vez.

Solo tienes que hacerlo una vez. De ahí en adelante, el atajo reemplaza esa foto.

## Corre, pero el fondo no cambia

- **Las dos acciones están en el orden equivocado.** **Generar fondo de hoy** va primero y **Establecer foto como fondo de pantalla** justo debajo.
- **No hay ninguna imagen conectada.** La segunda acción debe mencionar el resultado de la primera. Si el campo de la imagen está vacío, borra la acción y agrégala de nuevo debajo de la primera.
- **Apunta a la pantalla equivocada.** Toca el destino en **Establecer foto como fondo de pantalla** y revisa que esté seleccionado **Pantalla bloqueada**.
- **Estás viendo otra pantalla de bloqueo.** Si tienes varias y un Enfoque cambia entre ellas, el atajo solo cambia la que está en uso en ese momento.

## A mano funciona, pero en la mañana no

- **La automatización está desactivada.** En iOS 27, toca la **flecha** del activador y revisa que **Automatización** esté activada. En iOS 26, abre la pestaña **Automatización** y mira la entrada.
- **Se repite en los días equivocados.** Revisa que **Repetir** diga todos los días, no un solo día de la semana.
- **El celular estaba apagado o se acababa de reiniciar.** Después de un reinicio, el iPhone mantiene bloqueados tus datos hasta que ingresas tu código una vez. Si se actualizó en la noche, puede que la primera mañana no corra.
- **Es un activador de ubicación.** Para esos hay que activar **Configuración → Privacidad y seguridad → Localización → Servicios del sistema → Alertas y automatizaciones de Atajos**.

## No encuentro la acción

- La acción que pone la imagen se llama **Establecer foto como fondo de pantalla**. La que se llama **Cambiar entre fondos de pantalla** solo alterna entre pantallas de bloqueo que ya tienes.
- **Generar fondo de hoy** aparece después de instalar [Lock Screen Studio](app-store) y abrirla una vez.

## El fondo cambia, pero el contenido está mal

- **Faltan eventos:** abre **Configuración → Privacidad y seguridad → Calendarios** y dale a la app **Acceso completo**. Si los eventos tampoco están en la app Calendario, la cuenta no se está sincronizando: mira [Google Calendar y Outlook en la pantalla de bloqueo](google-outlook).
- **Faltan recordatorios:** lo mismo, en **Configuración → Privacidad y seguridad → Recordatorios**.
- **Sale con otra plantilla:** abre la app y revisa cuál está marcada para la automatización.
- **Muestra lo de ayer:** el atajo no ha corrido hoy. Revisa la sección anterior.

## ¿Sigue sin funcionar?

Borra la automatización y vuelve a crearla con [la guía paso a paso](automation). Toma unos dos minutos y suele ser más rápido que buscar el único interruptor que está mal.

## Preguntas

::faq

### ¿El fondo puede actualizarse varias veces al día?

Sí. Crea una segunda automatización con otra hora o con otro activador, como un Enfoque o tu alarma.

### ¿Gasta mucha batería?

No. Dibuja una imagen y se detiene. No queda nada corriendo en segundo plano el resto del día.

### ¿Por qué la app no cambia el fondo por sí sola?

Apple no permite que ninguna app ponga tu fondo de pantalla. Atajos es la única forma de hacerlo sin tocar nada, y por eso es parte de la configuración.

::end
