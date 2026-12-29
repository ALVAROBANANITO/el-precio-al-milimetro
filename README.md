# El Precio al Milímetro — prototipo 0.1

Juego de estimar el precio de objetos. Pensado para móvil y ordenador, instalable como PWA.

## Qué incluye

- Menú principal con **Jugar**, **Cómo se juega**, **Estadísticas** y **Ajustes**.
- Modo individual contra tres bots.
- Categorías: todo, tecnología, videojuegos, comida, vehículos, hogar, moda y deportes.
- Vidas iniciales: 3, 5, 10, 20 o un valor personalizado de 1 a 100.
- Cada ronda muestra un objeto y todos introducen su estimación en euros.
- La persona más cercana gana la ronda; la más alejada pierde una vida. Si hay empate en la mayor distancia, todos los empatados pierden una vida.
- El último jugador con vidas gana la partida.
- Multijugador preparado con salas públicas o privadas por código, de 2 a 12 personas, con sincronización en tiempo real mediante Supabase.
- Récords individuales guardados en el navegador.

**Los precios y objetos de este prototipo son datos de demostración inventados para la jugabilidad. No son precios reales ni se actualizan desde tiendas.**

## Probarlo en tu ordenador

1. Descomprime `el-precio-al-milimetro.zip`.
2. Abre la carpeta en Visual Studio Code (o cualquier editor).
3. Abre un terminal dentro de esa carpeta.
4. En Windows ejecuta:

   ```powershell
   py -m http.server 8000
   ```

5. Abre `http://localhost:8000` en Chrome o Edge.
6. Pulsa **Jugar → Individual** para probar una partida contra los tres bots.

No abras `index.html` haciendo doble clic: usa un servidor local para que el módulo JavaScript y la PWA funcionen correctamente.

## Activar multijugador online con Supabase

El modo individual funciona sin Supabase. Para salas online, necesitas una cuenta y un proyecto de Supabase. El plan Free cuesta 0 USD mientras el uso se mantenga dentro de sus límites; los proyectos gratuitos pueden pausarse tras una semana sin actividad. Consulta siempre los límites vigentes antes de compartir el juego públicamente.

1. Entra en https://supabase.com/ y crea un proyecto nuevo con el plan Free.
2. En el panel del proyecto abre **Authentication → Sign In / Providers** y activa el proveedor **Anonymous**. La app usa usuarios anónimos: no pide correo ni contraseña al jugador.
3. Abre **SQL Editor → New query**.
4. Abre el archivo `supabase/schema.sql`, copia todo el contenido, pégalo en SQL Editor y pulsa **Run**.
5. En el panel de Supabase abre **Project Settings → API** (o la sección de API Keys) y copia:
   - Project URL
   - Publishable key (o la antigua clave pública `anon`)
6. Abre `supabase-config.js` y sustituye los dos valores vacíos:

   ```js
   window.APP_CONFIG = {
     SUPABASE_URL: "https://TU-PROYECTO.supabase.co",
     SUPABASE_ANON_KEY: "sb_publishable_TU_CLAVE_PUBLICA"
   };
   ```

7. Guarda el archivo y vuelve a cargar la app. El indicador superior debe mostrar **Online conectado**.
8. Desde **Jugar → Multijugador**, crea una sala privada y comparte el código de seis caracteres. Tus amigos abren el mismo enlace, eligen su nombre y entran con ese código.
9. Para que cualquiera encuentre tu sala, créala marcando **Sala pública**; aparecerá en **Buscar servidor**.

**Nunca pongas una clave `service_role` o una contraseña de base de datos en `supabase-config.js`.** Solo se puede usar la clave pública/publishable. El esquema aplica RLS y las apuestas individuales se envían mediante una función SQL; aun así, esto sigue siendo un prototipo, no una arquitectura anti-trampas lista para un lanzamiento masivo.

## Publicarlo gratis en internet con GitHub Pages

1. Crea un repositorio **público** en https://github.com/ llamado `el-precio-al-milimetro`.
2. Sube el contenido de esta carpeta al nivel principal del repositorio. `index.html` debe quedar en la raíz y la carpeta `supabase` también.
3. En GitHub entra en **Settings → Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)`, y guarda.
6. Espera a que GitHub muestre la dirección publicada, normalmente `https://TU-USUARIO.github.io/el-precio-al-milimetro/`.
7. Abre esa dirección en tu móvil. En Android usa el menú del navegador y **Instalar aplicación** o **Añadir a pantalla de inicio**. En iPhone, abre el enlace en Safari, pulsa **Compartir → Añadir a pantalla de inicio**.

GitHub Pages aloja la parte web estática. Supabase mantiene las salas y sincroniza las respuestas online.

## Qué falta antes de un lanzamiento público serio

- Añadir muchas más preguntas y revisar sus precios de referencia.
- Sustituir emojis por imágenes propias o con licencia adecuada.
- Mover la resolución completa de las rondas a lógica de servidor para evitar trampas del anfitrión.
- Añadir desconexiones, reconexión, salida del anfitrión, expulsar jugadores, bloqueo de spam y moderación de nombres.
- Probar el juego en distintos móviles, navegadores y redes.
- Añadir privacidad, términos y mecanismos para reportar abusos antes de abrirlo al público.

## Archivos

- `index.html`: estructura de la app.
- `styles.css`: diseño adaptable.
- `app.js`: menú, bots, partida y cliente online.
- `supabase-config.js`: URL y clave pública del proyecto Supabase.
- `supabase/schema.sql`: tablas, RLS y funciones de sala.
- `manifest.webmanifest`, `service-worker.js`, `icon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`: instalación PWA y caché básica.


## Instalar en el móvil una vez publicado

- **iPhone/iPad:** abre el enlace publicado en Safari → botón Compartir → Añadir a pantalla de inicio → activa «Abrir como app web» si aparece → Añadir.
- **Android:** abre el enlace en Chrome → menú ⋮ → «Instalar aplicación» o «Añadir a pantalla de inicio».
- **Otros móviles:** abre el enlace con un navegador compatible y usa su opción de añadir a la pantalla de inicio. Si no ofrece instalación, se puede jugar igualmente desde el navegador.

Esto es una PWA: se instala desde un enlace, no aparece automáticamente en App Store ni Google Play. No tiene coste de tienda ni requiere cuenta de desarrollador de Apple/Google.
