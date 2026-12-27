# Guía técnica: implementación, publicación, permisos y skill para agentes

**Proyecto:** ASU Investor — demo de edificios en Asunción  
**Fecha:** 25–26/12/2026  
**Propósito:** documentar cómo se construyó y publicó la demo, qué permisos se utilizaron y cómo convertirla en una skill reusable para agentes, VS Code, Hermes u otros entornos.

> **Limitación del entorno actual:** la consulta del sistema indicó `OS: Windows` y que el entorno es **browser-only**: no puede leer ni modificar archivos locales ni ejecutar comandos de shell. Por eso no se pudo crear `C:\Users\<usuario>\Desktop\ASU-Investor` directamente. Para acceso local se debe lanzar el servicio con `llama-server --agent`.

## 1. Resultado publicado

- Repositorio/Space: https://huggingface.co/spaces/Stefii1a/asuncion-edificios-demo
- Aplicación estática: https://stefii1a-asuncion-edificios-demo.static.hf.space
- Estado verificado: `RUNNING`, SDK `static`.
- La web es una demo para cliente; no contiene datos inmobiliarios reales verificados.

### Estructura recomendada para el escritorio

```text
ASU-Investor/
├── index.html              # Estructura y textos ES/EN
├── styles.css              # Diseño responsive
├── app.js                  # Datos de demo e interacciones
├── INVESTIGACION.md        # Cuatro referencias inmobiliarias
├── README.md               # Uso, configuración y advertencias
├── GUIA_SKILL_AGENTE.md    # Esta guía
├── SKILL.md                # Especificación portable del skill
└── INSTALAR_ESCRITORIO.ps1 # Script opcional para Windows
```

En el Space los archivos están en la raíz porque el SDK static necesita `index.html` allí. La carpeta `ASU-Investor` es la estructura que debe crearse en el Desktop.

## 2. Cómo se implementó

1. Se definieron cuatro propiedades ficticias en `app.js`, con dirección, año, superficie, habitaciones, precio, coordenadas, imagen de referencia e ID Google marcado como `DEMO-GOOGLE-*`.
2. Se creó `index.html` con secciones de portfolio, mapa, aeropuerto, bancos, ventas e inversionistas.
3. Se agregaron textos `data-es` y `data-en` para cambiar el idioma sin recargar la página.
4. Se implementaron búsqueda, filtros, selector de propiedad en el mapa, conversor USD/PYG, tablas y formulario de demostración.
5. Se creó `styles.css` con variables de color, tarjetas, tablas, formulario y breakpoints para móvil y desktop.
6. Se agregaron avisos visibles de que precios, tasas, bancos, ventas, distancias y fotos son de referencia o simulados.
7. Se creó `INVESTIGACION.md` con Properati, OLX, La Diaria e Inmuebles24 como referencias conocidas; se dejó constancia de que no fueron auditadas en tiempo real.

## 3. Cómo se publicó

Se eligió Hugging Face Spaces porque el intento de creación en GitHub devolvió `403 Resource not accessible by personal access token`.

### Creación del Space

- Cuenta Hugging Face: `Stefii1a`.
- URI: `hf://spaces/Stefii1a/asuncion-edificios-demo`.
- SDK: `static`.
- Hardware solicitado: `cpu-basic`; para un sitio estático no se necesita GPU.

### Archivos subidos

Se utilizaron operaciones `put` de `hf_fs_write` para `index.html`, `styles.css`, `app.js`, `INVESTIGACION.md`, `README.md`, `GUIA_SKILL_AGENTE.md` y `SKILL.md`. También se eliminó el `style.css` predeterminado que no se utilizaba.

### Configuración necesaria para que arranque

La primera ejecución quedó en `CONFIG_ERROR` por falta de configuración en el README. Se corrigió agregando este frontmatter:

```yaml
---
title: ASU Investor — Asuncion Buildings Demo
sdk: static
app_file: index.html
---
```

Después de esa corrección, el runtime pasó a `RUNNING` y la URL estática quedó disponible.

## 4. Permisos y credenciales

No se incluye ni se reproduce ningún token en este documento.

| Acción | Permiso necesario | Resultado observado |
|---|---|---|
| Leer cuenta Hugging Face | Sesión autenticada | Cuenta `Stefii1a`; token fine-grained |
| Crear y escribir en el Space | `repo.write` y acceso al repo | Permitido; se crearon y actualizaron archivos |
| Publicar como Space estático | SDK static y `app_file` configurado | Funciona; runtime `RUNNING` |
| Crear repositorio GitHub | Token con permiso de administration/contents según el caso | Falló con 403; no se usó GitHub |
| Escribir en el escritorio Windows | Agente local con filesystem/shell y autorización explícita | No disponible en el entorno browser-only |

Para una skill reusable se recomienda:

- Guardar credenciales en variables de entorno o en el gestor de secretos del agente.
- No hardcodear tokens en `SKILL.md`, HTML, JavaScript o README.
- Solicitar confirmación antes de escribir fuera del workspace, especialmente en `Desktop`.
- Aplicar el principio de menor privilegio: solo `repo.write` cuando sea necesario para publicar.

## 5. Cómo copiar todo al escritorio de Windows

Este paso **todavía no se ejecutó** porque el entorno actual no tiene acceso local. Una vez habilitados el filesystem y shell del agente, la carpeta objetivo debe ser:

```text
%USERPROFILE%\Desktop\ASU-Investor
```

En PowerShell:

```powershell
$desktop = [Environment]::GetFolderPath('Desktop')
$destino = Join-Path $desktop 'ASU-Investor'
New-Item -ItemType Directory -Force -Path $destino
```

Después se deben copiar `index.html`, `styles.css`, `app.js`, `INVESTIGACION.md`, `README.md`, `GUIA_SKILL_AGENTE.md`, `SKILL.md` y `INSTALAR_ESCRITORIO.ps1` a `$destino`.

Si el repositorio es público y Git está instalado, otra opción es:

```powershell
git clone https://huggingface.co/spaces/Stefii1a/asuncion-edificios-demo.git $destino
```

Si es privado, primero autenticar con Hugging Face CLI o descargar el ZIP desde la interfaz web y extraerlo en `$destino`. No pegar tokens en el historial de PowerShell.

El script `INSTALAR_ESCRITORIO.ps1` también está disponible en el repositorio para facilitar la copia local. Para que el agente pueda realizar la copia directamente, el servicio local debe iniciarse con:

```bash
llama-server --agent
```

## 6. Skill portable para agentes

`SKILL.md` contiene una especificación independiente del proveedor. Una skill global debe:

1. Usar rutas relativas o variables de entorno, nunca una ruta de usuario fija.
2. Distinguir entre crear archivos locales y publicar remotamente.
3. Pedir permiso para operaciones destructivas o externas.
4. Validar que `index.html`, `styles.css` y `app.js` existan antes de publicar.
5. Dejar los datos sensibles fuera del repositorio.
6. Devolver al usuario las URLs y los permisos utilizados.

### VS Code

VS Code no obliga a usar un único formato de skill para todos los agentes. Instalar el paquete en el directorio de skills de la extensión/agente correspondiente o empaquetarlo como extensión. La ruta global depende de la versión y de la configuración; no debe inventarse.

### Hermes

Hermes debe configurarse con el mecanismo de skills de su versión. El `SKILL.md` incluido sirve como descripción portable; la instalación global debe hacerse en el directorio de skills de Hermes o mediante su plugin, según su documentación.

### Otros entornos

Para otros agentes, copiar la carpeta del proyecto y registrar `SKILL.md` como instrucción reutilizable. Evitar dependencias de Windows, Linux o macOS en el código de la web; las rutas de instalación sí deben adaptarse al sistema operativo.

## 7. Flujo recomendado para la skill

```text
Recibir solicitud
  → validar datos y idioma
  → crear carpetas dentro del workspace
  → generar HTML/CSS/JS y documentación
  → ejecutar validaciones disponibles
  → solicitar permiso antes de publicar
  → usar una credencial de menor privilegio
  → verificar runtime/URLs
  → informar archivos, permisos y advertencias
```

## 8. Validaciones y resolución de problemas

- **CONFIG_ERROR / Missing configuration in README:** agregar `sdk: static` y `app_file: index.html` al frontmatter del README.
- **403 Resource not accessible:** revisar el scope y los permisos del token; no compartir el token.
- **Failed to fetch:** reintentar cuando el servicio de red esté disponible; no significa que los archivos locales estén corruptos.
- **Mapa o imágenes no cargan:** verificar conexión y políticas de Google Maps/Unsplash; son recursos externos.
- **Formulario no envía datos:** es intencional; actualmente es solo una demo sin backend.

## 9. Estado de la solicitud de escritorio

- Guía y skill: publicados en el repositorio.
- Script de PowerShell: disponible para ejecución local.
- Carpeta en `Desktop`: pendiente de un entorno con acceso local mediante `llama-server --agent`.
- No se afirmó falsamente que se haya escrito en el escritorio.
