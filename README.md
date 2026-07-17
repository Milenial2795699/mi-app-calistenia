# Calistenia Pro - Aplicación Móvil para Android (APK)

¡Bienvenido al código fuente de **Calistenia Pro**! Esta es una aplicación móvil diseñada específicamente para entusiastas de la calistenia, con una interfaz premium y moderna estilo oscuro (dark mode), temporizador integrado de descanso, racha de entrenamientos y biblioteca de ejercicios.

---

## 🚀 Cómo obtener el APK para tu Teléfono Android

Tienes dos métodos sencillos para generar el archivo `.apk` e instalarlo en tu móvil.

### Método 1: Compilación Automática en la Nube (Recomendado y Gratis)
No necesitas instalar nada en tu computadora. Puedes usar la nube de GitHub:
1. Crea un nuevo repositorio vacío en tu cuenta de GitHub (ej. `mi-app-calistenia`).
2. Sube esta carpeta (`calistenia-app`) a tu repositorio de GitHub.
3. Ve a la pestaña **Actions** en la página de tu repositorio de GitHub.
4. Verás el flujo de trabajo **Compilar APK de Android**. Se ejecutará automáticamente al subir el código, o puedes iniciarlo manualmente pulsando "Run workflow".
5. Una vez finalizado (toma unos 2 minutos), haz clic en la compilación exitosa y en la sección **Artifacts** (al final de la página) descarga el archivo `CalisteniaPro-Debug-APK`.
6. Pasa el archivo `.apk` a tu teléfono Android e instálalo (deberás permitir la instalación de aplicaciones de orígenes desconocidos cuando te lo solicite el teléfono).

---

### Método 2: Usar Android Studio (Local)
Si quieres probar el código o compilarlo en tu máquina:
1. Descarga e instala **Android Studio** si aún no lo tienes.
2. Abre Android Studio y selecciona **Open an existing project**.
3. Selecciona la carpeta `calistenia-app`. Android Studio descargará automáticamente las dependencias y configurará Gradle.
4. Conecta tu teléfono Android por USB (con la depuración USB activada) o inicia un Emulador.
5. Haz clic en el botón de **Run (Flecha verde)** para instalarla directamente en tu teléfono, o ve a la barra superior en **Build > Build Bundle(s) / APK(s) > Build APK(s)** para generar el archivo APK en tu computadora.

---

## 💻 Vista Previa Local en el Navegador

Puedes probar la interfaz de la aplicación de inmediato en tu computadora:
1. Entra a `app/src/main/assets/`
2. Haz doble clic en el archivo `index.html` para abrirlo en tu navegador favorito (Chrome, Edge, Firefox, Safari).
3. Presiona `F12` en tu teclado y activa la **Vista de Dispositivo Móvil (Device Toggle)** para ver la app exactamente como lucirá en tu teléfono.

---

## 🎨 Características de Diseño Implementadas
* **Modo Oscuro Obsidian**: Tonos grises profundos con acentos vibrantes violeta y cyan neón que no cansan la vista.
* **Diseño Ultra-Responsivo**: Estructura SPA (Single Page Application) fluida con barra de navegación inferior persistente.
* **Hilos de Sonido Offline**: Generación de tonos de alerta dinámicos usando Web Audio API, eliminando archivos pesados y asegurando el funcionamiento 100% sin internet.
* **Persistencia Local**: Progreso de racha y entrenamientos guardados automáticamente mediante `localStorage` de Android.
* **Detalles Deslizables**: Drawer inferior animado para la guía paso a paso de los ejercicios.
