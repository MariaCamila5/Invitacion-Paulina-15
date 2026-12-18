# Invitación digital · XV años de Paulina Usquiano Calle

Invitación interactiva hecha con **React + Vite**. Empieza con un sobre cerrado con sello de lacre dorado. Al pulsar **ABRIR INVITACIÓN** suena la canción, la solapa se abre, la carta sale del sobre y aparece la invitación completa.

---

## 1. Requisitos

- [Node.js](https://nodejs.org) 18 o superior (recomendado: versión LTS).

## 2. Ejecutar el proyecto

```bash
npm install        # solo la primera vez
npm run dev        # abre http://localhost:5173
```

Para ver la invitación en el celular mientras trabajas (misma red wifi):

```bash
npm run dev -- --host
```

y abre en el celular la dirección `Network` que aparece en la terminal.

Versión final optimizada:

```bash
npm run build      # genera la carpeta dist/
npm run preview    # revisa la versión final en http://localhost:4173
```

---

## 3. Incorporar la canción definitiva

1. Consigue el archivo de la canción en **MP3** (con los permisos para usarlo).
2. Cámbiale el nombre a `cancion.mp3`.
3. Cópialo en `public/audio/cancion.mp3`.
4. Listo. La canción:
   - empieza **solo** cuando el invitado pulsa *ABRIR INVITACIÓN* (los navegadores bloquean el sonido automático);
   - entra con el volumen subiendo suavemente;
   - se repite en bucle y **no se reinicia** al desplazarse por las secciones;
   - se pausa si el invitado sale de la pestaña y se reanuda al volver.

Recomendaciones: MP3 de 128 kbps y menos de 5 MB, para que cargue rápido con datos móviles. Si quieres que empiece en un momento concreto de la canción, recórtala antes con un editor de audio.

¿Otro nombre o formato? Cámbialo en `src/config/invitacion.js`:

```js
musica: {
  src: '/audio/mi-cancion.mp3',
  volumen: 0.6, // 0 = silencio, 1 = máximo
},
```

> Mientras no exista el archivo, la invitación funciona con normalidad y el botón de música no aparece. En la consola solo verás un aviso informativo.

**Controles de música:** botón flotante (abajo a la derecha) para pausar y reanudar, con barras animadas mientras suena. En computadores también aparece un control de volumen. En iPhone el volumen se maneja con los botones del teléfono (Apple no permite cambiarlo desde la web).

---

## 4. Cambiar textos y datos

Todo el contenido está en **un solo archivo**: `src/config/invitacion.js`.

| Qué cambiar | Dónde |
|---|---|
| Nombre, apellidos, inicial del sello | `quinceanera` |
| Texto y botón del sobre | `sobre` |
| Fecha, hora, lugar y dirección | `evento` |
| Mensaje de invitación | `mensaje` |
| Textos de la cuenta regresiva | `cuentaRegresiva` |
| Código de vestuario | `vestuario` |
| WhatsApp y mensaje predeterminado | `confirmacion` |
| Despedida | `despedida` |

**Fecha del contador:** `evento.fechaISO` usa el formato `AAAA-MM-DDTHH:MM:SS-05:00`. El `-05:00` es la hora de Colombia (America/Bogota), así que el contador es exacto desde cualquier país. Al llegar el momento del evento, el contador se detiene y muestra el mensaje especial.

**WhatsApp:** el número va con el indicativo del país y sin espacios (`57` + `3216038125`). El botón usa `wa.me`, que abre la app en el celular y WhatsApp Web o Escritorio en el computador.

**Confirmación de asistencia:** el invitado escribe su nombre y elige *Sí, asistiré* o *No podré asistir*. Al pulsar *Confirmar por WhatsApp* se abre el chat con el mensaje ya redactado con esas respuestas. Si falta el nombre o la respuesta, la página lo indica y no abre WhatsApp. Los textos de los dos mensajes están en `confirmacion.mensajeSi` y `confirmacion.mensajeNo`; `{nombre}` se reemplaza por el nombre escrito y los asteriscos ponen el texto en negrita en WhatsApp.

**Google Maps:** el botón *Ver ubicación* busca el texto de `evento.busquedaMapa`. Si prefieres un enlace exacto, abre el lugar en Google Maps → *Compartir* → copia el enlace y, en `src/components/secciones/InfoEvento.jsx`, reemplaza `urlMapa` por ese enlace.

---

## 5. Cambiar fotografías

Las fotos son opcionales. Sin fotos, la portada muestra un medallón dorado con el monograma y la galería no aparece.

1. Copia las fotos en `public/images/` (por ejemplo `paulina-portada.jpg`).
   - Formato JPG o WEBP, idealmente de menos de 400 KB cada una.
   - Portada: foto vertical (proporción 3:4).
2. Escribe sus rutas en `src/config/invitacion.js`:

```js
fotos: {
  portada: '/images/paulina-portada.jpg',
  galeria: [
    { src: '/images/foto-1.jpg', alt: 'Paulina sonriendo' },
    { src: '/images/foto-2.jpg', alt: 'Paulina con vestido de gala' },
  ],
},
```

La galería («Mis recuerdos») aparece automáticamente después del mensaje cuando hay al menos una foto.

**Imagen al compartir por WhatsApp:** agrega `public/images/vista-previa.jpg` (1200 × 630 px) y descomenta la etiqueta `og:image` en `index.html`, poniendo la dirección completa de tu sitio publicado.

---

## 6. Cambiar colores y tipografías

Edita `src/styles/variables.css`:

```css
--dorado: #b08d57;
--dorado-claro: #d8bd8a;
--champana: #e9dcc7;
--marfil: #fff9ef;
--blanco-calido: #fffcf7;
--vino: #8f2635;
--rosa-empolvado: #d9a5a0;
```

Tipografías incluidas en el proyecto (no dependen de internet):

- **Cormorant Garamond**: títulos y nombres (serif elegante).
- **Great Vibes**: mensajes especiales y nombre de Paulina (caligráfica).
- **Montserrat**: datos informativos (limpia).

Para cambiar una tipografía: `npm install @fontsource/NOMBRE`, impórtala en `src/main.jsx` y actualiza `--fuente-titulos`, `--fuente-especial` o `--fuente-info`.

**Rosas de acuarela:** los ramilletes combinan las rosas rojas y las rosas rosadas que se entregaron como imágenes. Se les quitó el fondo y se compusieron en tres piezas, guardadas en `src/assets/flores/`:

- `ramo-esquina.webp`: ramillete para esquinas (se refleja automáticamente según la esquina).
- `ramo-horizontal.webp`: ramillete centrado (pie del sobre, confirmación y despedida).
- `boton-rojo.webp`: botón de rosa para acentos pequeños (ornamentos, vestuario).

Para cambiarlas, reemplaza esos archivos conservando el nombre (PNG o WEBP con fondo transparente), o cambia las rutas en `src/config/flores.js`. Los recortes originales sin fondo, en alta resolución, están en `recursos-originales/` por si quieres crear otras composiciones.

Los demás recursos gráficos (filigranas, sello, marcos, destellos, pétalos que caen, íconos) son SVG y CSS propios en `src/components/decoracion/`. Los degradados dorados están en `DefinicionesSVG.jsx`.

---

## 7. Publicar en Vercel

### Opción A: desde GitHub (recomendada)

1. Sube esta carpeta a un repositorio de GitHub (sin `node_modules` ni `dist`; el `.gitignore` ya los excluye).
2. Entra a [vercel.com](https://vercel.com), inicia sesión con GitHub y pulsa **Add New → Project**.
3. Elige el repositorio. Vercel detecta **Vite** automáticamente:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Pulsa **Deploy**. En un minuto tendrás un enlace como `https://invitacion-xv-paulina.vercel.app`.
5. Cada cambio que subas a GitHub (por ejemplo, la canción) se publica solo.

### Opción B: desde la terminal

```bash
npm install -g vercel
vercel          # primera vez: responde las preguntas (acepta los valores sugeridos)
vercel --prod   # publica la versión definitiva
```

Para cambiar el nombre del enlace: en Vercel → tu proyecto → **Settings → Domains**.

---

## 8. Estructura del proyecto

```
invitacion-xv-paulina/
├── index.html                  # HTML base y metadatos para compartir
├── package.json
├── vite.config.js
├── public/
│   ├── favicon.svg
│   ├── audio/                  # ← aquí va cancion.mp3
│   └── images/                 # ← aquí van las fotografías
└── src/
    ├── main.jsx                # punto de entrada y tipografías
    ├── App.jsx                 # orquesta apertura, música y secciones
    ├── config/
    │   └── invitacion.js       # ← TODOS los datos editables
    ├── hooks/
    │   ├── useAudio.js         # reproducción, pausa, volumen
    │   ├── useCuentaRegresiva.js
    │   └── useInvitacionVisible.js
    ├── styles/
    │   ├── variables.css       # ← colores y tipografías
    │   └── global.css          # estilos compartidos y botones
    └── components/
        ├── intro/
        │   ├── SobreCerrado.jsx       # tarjeta cerrada (sobre, solapa, sello, carta)
        │   └── AnimacionApertura.jsx  # pantalla inicial y secuencia de apertura
        ├── musica/
        │   └── ReproductorMusica.jsx  # botón flotante de música
        ├── secciones/
        │   ├── Portada.jsx            # 01
        │   ├── Mensaje.jsx            # 02
        │   ├── Galeria.jsx            # opcional, con fotos
        │   ├── CuentaRegresiva.jsx    # 03
        │   ├── InfoEvento.jsx         # 04
        │   ├── CodigoVestuario.jsx    # 05
        │   ├── Confirmacion.jsx       # 06
        │   └── Despedida.jsx          # 07
        └── decoracion/                # rosas, ornamentos, marcos, sello, íconos
```

### Secuencia de apertura

| Fase | Qué ocurre |
|---|---|
| `cerrado` | Sobre flotando suavemente; el sello late; botón con brillo |
| `abriendo` | Empieza la música; el sello se desprende y la solapa gira en 3D |
| `revelando` | La carta sale del sobre y su contenido aparece de forma escalonada |
| `saliendo` | La carta se acerca y la escena se funde con la invitación principal |

Los tiempos se ajustan en `src/components/intro/AnimacionApertura.jsx` (`TIEMPOS`). Si el equipo tiene activada la opción *reducir movimiento*, la secuencia se acorta automáticamente.
