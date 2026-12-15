# Halfsec — Overlays para iRacing

> **Leé la carrera en medio segundo.**  
> 16 overlays nativos en Windows para iRacing. **100 % gratis, sin suscripciones ni tarjeta.**

![Halfsec — Header de la landing page](./docs/header.png)

---

## Descarga

- **Descargar gratis para Windows (ZIP):** [Overlays-for-iRacing.zip](https://github.com/patricio-ar/overlays-for-iracing/releases/latest/download/Overlays-for-iRacing.zip)
- **Notas de la versión:** [Último release en GitHub](https://github.com/patricio-ar/overlays-for-iracing/releases/latest)

> Windows 10 / 11 • Sin permisos de administrador • Actualizaciones automáticas firmadas (`ed25519`) con rollback automático si una versión falla al iniciar.

---

## Qué incluye Halfsec

### 16 overlays nativos por categoría

- **Pista:**
  - **Standings:** Soporte multiclase y por equipos con SOF, iRating, diferencias por sector y paradas.
  - **Relative:** Distancia en segundos a los autos cercanos, rezagados e incidentes.
  - **Radar:** Barras laterales de proximidad para correr puerta a puerta sin tapar la pista.
  - **Track Map:** 471 pistas ya dibujadas; las que falten se dibujan solas en tu primera vuelta.
- **Tu auto:**
  - **Pedals:** Arcos de freno, acelerador y embrague junto a marcha, velocidad y ángulo de volante.
  - **Input Graph:** Trazo continuo a 60 Hz para revisar modulación, *trail braking* y activación de ABS.
  - **Car Bar:** Estado de limitador, luces, limpiaparabrisas y ABS con ajuste vivo de BB, TC y mapa motor.
  - **Pit:** Velocidad frente al límite de boxes, distancia al cajón, marca de frenado y servicio pedido.
- **Ritmo y nafta:**
  - **Delta:** Barra en vivo contra tu mejor vuelta, último registro y tiempo proyectado.
  - **Fuel:** Calcula el consumo por auto y pista ignorando vueltas con bandera amarilla o boxes.
  - **Stint Analyzer:** Desglose vuelta a vuelta del stint con promedio, mejor registro y vueltas invalidadas.
- **Carrera:**
  - **Session:** Tiempo restante, vueltas estimadas, reloj de sesión y barra de progreso.
  - **Flags:** Avisos inmediatos de banderas de carrera con indicador de sector afectado.
  - **Weather:** Temperatura de pista y aire con tendencia en vivo, goma acumulada y viento relativo.
- **Stream:**
  - **Chat de Twitch:** Mensajes, suscripciones y menciones en formato compacto o ancho.
  - **Music:** Canción y barra de progreso en Windows en 3 formatos: cápsula, barra o portada.

### El Hub y Edit Layout

- **Resumen e historial:** Registro automático de sesiones locales con posición, mejor vuelta, incidentes, delta de iRating y consumo promedio.
- **Vista previa (Modo Test):** Probá y organizá tus overlays con datos de ejemplo sin necesidad de abrir iRacing.
- **Perfiles automáticos:** Configuración independiente por tipo de sesión (Práctica, Qualy, Carrera) y por auto, con soporte para carreras por equipo.
- **Buscador rápido (`Ctrl + K`):** Saltá al instante a cualquier overlay, ajuste o acción desde el teclado.
- **Edit Layout visual:** Arrastrá y redimensioná directo en pantalla con guías magnéticas a los bordes (`Shift` para movimiento libre) y elegí entre **3 estilos** (`Classic`, `Graphite`, `Paper`) en fondo sólido o vidrio (**Acrylic de Windows 11**) con opacidad regulable.

### Ingeniería y rendimiento

- **Lectura directa a 60 Hz:** Lee directo de la memoria compartida de iRacing en **`1 ms` por cuadro**, sin intermediarios de red.
- **Consumo mínimo:** **`9 %` de un solo núcleo** (**`< 1 %`** en un CPU de 16 núcleos) medido en carrera real con **60 autos en pista y 14 overlays activos**.
- **Cero consumo en reposo:** Los overlays apagados no consumen recursos y El Hub minimizado no realiza trabajo de fondo.
- **Instalación liviana:** Descarga de ~160 MB (375 MB instalada), sin permisos de administrador.

### Listo para Streamers (OBS)

- Servidor local integrado (`127.0.0.1:8791/stream`) para sumar tus overlays como **Browser Source** en OBS a resolución nativa, sin capturar ventanas ni recortar pantalla.
- Control por módulo para elegir qué overlays van a tu monitor y cuáles salen exclusivamente en tu stream.

### Privacidad y arquitectura

- **100 % local en pista:** La telemetría no sale de tu PC; solo usa internet para chat de Twitch, actualizaciones y cuentas.
- **Cuenta gratis y simple:** Inicio de sesión opcional gratuito mediante Supabase con email/contraseña o Google.
- **Actualizaciones firmadas:** Publicadas en [`patricio-ar/overlays-for-iracing`](https://github.com/patricio-ar/overlays-for-iracing) con firma `ed25519` y rollback automático.

---

## Próximamente

- **Ingeniero de carrera con IA por radio:** Consultá ritmo, consumo o estrategia por voz en medio de la carrera sin sacar la vista de la pista.

---

## Notas sobre assets y derechos

Los nombres de pilotos, tiempos de vuelta, mensajes del chat y canciones visibles en las capturas son datos de ejemplo.

Los PNG de los overlays tienen fondo semitransparente (80 % de opacidad), por lo que deben mostrarse siempre sobre superficies oscuras.

Este proyecto no está afiliado ni respaldado oficialmente por iRacing.com Motorsport Simulations.
