---
title: "Le pregunté al I Ching sobre la validez de mi aplicación de consulta del I Ching (y su respuesta me sugirió mejoras)"
date: 2026-12-10
author: "Dài Líng Nà (黛灵娜)"
showAuthor: true
showAuthorBottom: true
showFooterAuthor: true
tags: ["Casos de estudio"]
description: "Caso de estudio: le pregunté al I Ching sobre la validez de mi app de consulta del I Ching. Aquí su respuesta."
summary: "Relato de cómo sometí mi propia aplicación de consulta del I Ching al juicio del oráculo, qué reveló el Hexagrama 25 cambiando al 12 sobre el papel del consultante y qué cambios concretos debía introducir en la interfaz."
math: false
draft: false
---

En este artículo inaugural de la sección de casos de estudio, o el I Ching en la práctica, de mi sitio web, les cuento sobre una consulta que le hice al I Ching usando mi app de consulta... sobre esa misma app de consulta.

![Cielo redondo, tierra cuadrada: un mismo bucle que une la milenrama antigua con el trazo digital.](featured.jpg "Cielo redondo, tierra cuadrada: un mismo bucle que une la milenrama antigua con el trazo digital.")

## Los principios de diseño de mi app de consulta del I Ching

[Mi historia con el I Ching data desde hace muchos años]({{< relref "articulos/el-hexagrama1-de-el-ichingon" >}}). Y mucho antes de que siquiera me planteara emprender mi proyecto de divulgación del I Ching y el desarrollo de una app de consulta para el I Ching, ya existían sitios en internet que permitían obtener la tirada de las 6 líneas de un hexagrama en el computador.

Comúnmente, los programas de computación que requieren generar azar lo hacen mediante generadores de números pseudo-aleatorios, y seguramente estos programas de consulta del I Ching no serían la excepción. Por otra parte, al invocar un generador de números pseudo-aleatorios, el usuario que hace la consulta no participa para nada en la obtención de la tirada. Todo esto, pensaba yo, no fomentaba un proceso de consulta oracular idóneo, pero tampoco en aquel entonces podía precisar por qué, o siquiera, qué es lo que hace que una consulta del I Ching sea válida. 

¿Bajo cuáles condiciones el I Ching nos habla? Esta pregunta me la hacía yo a medida que fui conociendo este oráculo. ¿Era factible sustituir las monedas por un dispositivo electrónico, o al hacerlo se invalidaba todo el ritual? En todo caso los chinos mismos cambiaron el dispositivo físico con el que se generaba la tirada: ya a finales de la dinastía Han, comenzaron a utilizar monedas en vez de tallos de milenrama, como explico en mi artículo sobre [cómo usar las monedas]({{< relref "articulos/como-consultar-el-iching-con-las-monedas" >}}).

Aún todavía algunas personas usan los tallos de milenrama para generar azar, pero lo que me llamó la atención es que los chinos no tuviesen reparos en sustituir los tallos de una planta, que según sus creencias recogía el Qi o la energía de los lugares sagrados donde crecía, por monedas metálicas que además se usaban para algo tan mundano como el dinero.

No siempre, ni en todas las culturas, el dinero tuvo esa connotación mundana como para nosotros en Occidente. Los chinos veían a las monedas como objetos imbuidos de significado cosmológico, autoridad imperial (el emperador era considerado el Hijo del Cielo), y poder espiritual. Aunque algunos puristas consideraban a los tallos de milenrama como superiores, ritualmente hablando, había argumentos a favor del uso de las monedas.

Las monedas acuñadas durante largos reinos de paz y prosperidad se consideraba que absorbían esta energía (Qi) y la autoridad protectora de estos periodos. Tampoco debemos olvidar que las monedas chinas eran redondas con un hueco central cuadrado en el medio. Aparte del pragmatismo (las monedas así se podían amarrar juntas), esto tenía una relación simbólica con el principio cosmológico de "[Cielo redondo, Tierra cuadrada]({{< relref "articulos/como-consultar-con-app/" >}})" o 天圆地方. El peso simbólico de esto era importante: al sostener una moneda de esas en tus manos sostenías una representación microcósmica del Universo y estabas canalizando la energía del Cielo y la Tierra durante el ritual divinatorio.

Sea como fuese, una cosa estaba clara: tanto las monedas chinas como los tallos de milenrama se creían poseedoras de cierta cualidad "espiritual" o "ritual" que seguramente un computador generando números pseudo-aleatorios no tiene... ¿o sí? ¿Cuáles cualidades debía tener un objeto o dispositivo para hacerlo adecuado al ritual de consulta oracular del I Ching? Sé que esta pregunta podría sonar a disparate, tanto para los puristas del ritual, como para las mentes escépticas que no ven en todo esto más que puro misticismo y superstición. 

Pero yo no me ubicaba en ninguno de estos bandos. Yo comencé a aproximarme al asunto desde la perspectiva del pensamiento de sistemas, que considera cada entidad o proceso como compuesto por subpartes que interactúan entre sí y que tienen determinadas funciones. Uno de los componentes del I Ching - las monedas o los tallos de milenrama - tenía como función generar cada línea de la tirada del hexagrama aleatoriamente. También notaba que muchos expertos del I Ching no le dan importancia a que las monedas sean aquellas monedas chinas con el hueco cuadrado en el centro. De hecho, mucha gente actualmente usa cualquier tipo de monedas, siempre y cuando las tres monedas sean todas iguales. El consenso entre la comunidad de practicantes del I Ching es aceptar esto como válido.

Yo no podía pretender aislar lo "espiritual" de las monedas o los tallos de milenrama y reproducirlo mediante código en un computador. Si lo "espiritual" fuese realmente una condición sine qua non, todo intento de crear un vehículo oracular mediante algún dispositivo electrónico estaría condenado al fracaso. Pero sí podía identificar ciertas cualidades del proceso: la manipulación física del vehículo oracular por el consultante y el ruido o azar del entorno que influye en la forma en que caen esas monedas al ser lanzadas. 

Todo esto me llevó a plantearme un mecanismo mediante el cual el usuario, haciendo trazos sobre un lienzo, genera el azar necesario para la tirada que determina cada línea. Y así nació el componente del vehículo oracular de mi sistema de consulta del I Ching, que bauticé como Captura de Entropía Cinestésica (o KEC por sus siglas en inglés). Sobre esto puedes leer más en mi [whitepaper]({{< relref "articulos/i-chingon-whitepaper/" >}}).

La manipulación física de un objeto para generar azar estaba modelada por la KEC. En el diseño de la interfaz de usuario, los trazos del usuario se harían sobre un lienzo en el cual hay un cuadrado y un círculo, lo cual es la representación simbólica del principio de "Cielo redondo, Tierra cuadrada" antes mencionado. Aquí nuevamente me veo recibiendo críticas de los puristas del I Ching y de los escépticos materialistas para quienes toda mención de "ritual" suena a puro misticismo baladí.

Contrario a aquellos escépticos, para mí el ritual sí tiene importancia. Su importancia es que el consultante pueda asumir un estado o disposición que facilite recibir la sabiduría del oráculo. Y contrario a los puristas del I Ching, no creo que haya algún componente especial mágico o metafísico sin el cual el ritual no funciona. Una disposición mental adecuada y la participación física del consultante durante el proceso de consulta oracular - eso para mí era lo esencial.

Y pensando así, fui identificando otros componentes esenciales de la consulta oracular. Por otro lado estaba el I Ching mismo, que no es sino un alfabeto de 64 símbolos o hexagramas que se relacionan entre sí mediante las mutaciones de las líneas y donde cada uno describe una situación o configuración particular de la vida. Este componente lo designé como el motor analítico del sistema.

Y finalmente, el tercer componente, el hermenéutico, es el que nos permite interpretar el significado de la tirada para la pregunta del consultante. En la antigua China, y todavía hoy en día, el intérprete es una persona con muchos años de experiencia y conocimiento sobre el I Ching. El intérprete no necesariamente es el mismo consultante, lo cual me llevó a pensar que podría ser una IA. Pero para utilizar a la IA como intérprete, había que restringir su acción, por razones que explico en el [whitepaper]({{< relref "articulos/i-chingon-whitepaper/" >}}) y en este [otro artículo]({{< relref "articulos/crisis-complacencia-ia" >}}).

Fue así como finalmente creé el protocolo CSHC con tres componentes: el generador de entropía cinestésica (KEC), el motor analítico (el I Ching mismo), y el motor hermenéutico (el intérprete IA). Ya tenía mi app funcional de consulta del I Ching. Pero me seguía asaltando una duda: ¿y si todo esto no servía para generar lecturas válidas?

Y entonces se me ocurrió preguntarle esto al I Ching, usando la misma app que había desarrollado:

> He desarrollado una aplicación de consulta del I Ching que usa los trazos del usuario sobre un lienzo para generar entropía y con ello obtener el hexagrama resultante (y las líneas móviles) de su consulta, que luego es interpretada por un LLM (IA). ¿Son válidas estas lecturas del I Ching? ¿Respetan los principios funcionales del oráculo?

## La respuesta del oráculo

La consulta devolvió el **[Hexagrama 25]({{< relref "/hexagramas/hex25" >}}) (無妄 Wu Wang - La Inocencia / Lo Inesperado)**, con la **primera línea móvil**, mutando hacia el **[Hexagrama 12]({{< relref "/hexagramas/hex12" >}}) (否 P'i - El Estancamiento)**. Puedes descargar y leer el [informe completo de esta consulta en PDF](/pdf/ElIChingon-Report-2026-09-19-Hex25-IA.es.pdf) para examinar el texto canónico y el análisis tal como los generó la propia aplicación.

Lo primero que llamó mi atención fue cómo el Hexagrama 25 desplazó por completo la premisa de mi pregunta. Yo había enfocado la duda desde la ingeniería: quería saber si el lienzo, la captura de entropía y el modelo de lenguaje eran técnicamente legítimos. El oráculo señaló que el medio técnico por sí solo no define la validez de una lectura. La imagen del trueno corriendo bajo el cielo apunta a un impulso espontáneo que funciona únicamente cuando existe rectitud en el vínculo entre quien pregunta, el símbolo y quien interpreta.

En mi afán de validar mi diseño para un sistema de consulta oracular con tres componentes (KEC, I Ching como motor analítico y la IA como motor hermenéutico), me había olvidado de un cuarto componente esencial del sistema: ¡el consultante mismo! La inocencia a la cual alude el hexagrama 25 es el impulso conforme al orden natural del universo. En cierta medida, ese impulso es capturado por el componente KEC, como también lo es cuando el consultante lanza las monedas, pero no podemos olvidar ni apartar de esto la actitud mental del consultante durante todo el ritual. 

La [actitud del consultante]({{< relref "articulos/actitud-correcta-iching" >}}), como yo en el fondo sabía pero no lo tenía bien presente cuando hice la pregunta al I Ching, es extremadamente importante y no podemos separarla de todo el sistema. En otras palabras, para que se tenga una consulta oracular válida tiene que haber un consultante consciente y comprometido con el proceso. Si hablamos del I Ching como un espejo, este no puede reflejar nada si no hay nadie a quien reflejar. Todo esto es obvio en retrospectiva pero muchas veces, cuando estamos atascados en un problema y consultamos al I Ching, es porque no podemos ver nuestros propios puntos ciegos en ese momento. El I Ching es particularmente útil para destrabarnos en tales situaciones.

![Forma y sustancia frente a frente: el espejo no refleja nada si no hay nadie mirando.](self-reference-infinite-loop.webp "Forma y sustancia frente a frente: el espejo no refleja nada si no hay nadie mirando.")

De sumo interés en esta lectura es la raíz estructural de la situación: la metáfora del adorno (el fuego al pie de la montaña), que es el [Hexagrama 22]({{< relref "/hexagramas/hex22" >}}). El adorno tiene éxito en los asuntos pequeños y hace más accesible la experiencia, pero jamás reemplaza al fundamento. Aplicado a mi proyecto, es la forma del I Ching para decirme que el lienzo con la cuadratura del círculo en la interfaz, los detalles técnicos de la implementación de la app y la interpretación del LLM, todo eso es solo forma, no sustancia. Sirven para hacer el conjunto utilizable y ameno, pero no son un sustituto para la actitud y la presencia consciente del consultante en el momento de hacer la consulta. Sin esa presencia consciente del consultante, no hay sustancia - el consultante no recibe la respuesta del oráculo porque no hay una disposición de receptividad mental de inocencia (hexagrama 25).

La primera línea móvil ("Un proceder inocente trae ventura") confirmó que el impulso inicial detrás de la aplicación - abrir una consulta mediante un gesto simple y transparente - era válido. Sin embargo, al estar en la primera posición, esa aprobación se limita al punto de partida y no garantiza el resultado final. El riesgo quedaba dibujado en el Hexagrama 12, El Estancamiento: si el sistema prioriza la facilidad de consumo, las respuestas rápidas o la apariencia de certeza, la comunicación real entre la pregunta y el símbolo se corta, y el oráculo queda reducido a mero entretenimiento, a mero horóscopo de feria.

## Del símbolo al código: qué cambió en la aplicación

Tomarme en serio esta respuesta implicaba aceptar que el código es solo una parte del sistema, y que la disposición del usuario durante el ritual importa tanto o más que la interfaz. A raíz de esa consulta, introduje varios cambios concretos en la aplicación:

* **Fricción ritual deliberada:** Agregué una advertencia previa antes de iniciar cualquier tirada (acompañada por la imagen del Hexagrama 33) que obliga al usuario a detenerse, mantener en mente una imagen precisa de su pregunta y confirmar que se acerca sin expectativas mecánicas.
* **Desmitificación explícita:** Dejé claro tanto en la interfaz como en la advertencia inicial del informe PDF que el I Ching no adivina el futuro, sino que funciona como un espejo del estado presente cuyas respuestas requieren tiempo para ser digeridas.
* **Pedagogía del método:** Creé el tutorial interactivo paso a paso y publiqué guías detalladas sobre cómo realizar una consulta adecuadamente, ya sea con la app o usando monedas físicas.
* **Sobriedad en la interpretación:** Ajusté las instrucciones del motor hermenéutico para que el modelo evite certezas absolutas, moralejas prefabricadas o lisonjas, y devuelva siempre la responsabilidad del juicio al consultante.

Al final, la consulta no me dio un certificado técnico de validez, pero cumplió exactamente la función que debe tener el I Ching: señalar el punto ciego de mi planteamiento y hacer que yo mismo me diera cuenta de qué debía corregir para que la herramienta sirva al oráculo en lugar de intentar sustituirlo.