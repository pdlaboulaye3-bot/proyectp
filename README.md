# Sistema Municipal de Laboulaye

Sistema web interactivo para la Municipalidad de Laboulaye, Córdoba, Argentina.

## 📋 Descripción

Sistema completo que incluye:
- **Panel de Administración**: Gestión de marcadores y contenido
- **Video Institucional**: Reproducción de video embebido de YouTube
- **Mapa Interactivo**: Visualización de puntos de interés en Leaflet con videos e información

## 🚀 Características

### Panel de Administración
- ✅ Agregar, editar y eliminar marcadores
- ✅ Configurar video institucional
- ✅ Estadísticas en tiempo real
- ✅ Persistencia de datos con localStorage

### Mapa Interactivo
- 🗺️ Mapa de OpenStreetMap con Leaflet.js
- 📍 Marcadores personalizados
- 🎥 Videos por ubicación
- ℹ️ Información detallada de cada punto

### Video Institucional
- 🎬 Reproductor de YouTube embebido
- 🔧 Configurable desde el panel de administración

## 📦 Estructura de Archivos

```
/
├── index.html      # Archivo HTML principal
├── styles.css      # Estilos CSS
├── script.js       # Lógica JavaScript
└── README.md       # Este archivo
```

## 🛠️ Instalación

1. **Descarga los archivos**:
   - index.html
   - styles.css
   - script.js

2. **Coloca todos los archivos en la misma carpeta**

3. **Abre `index.html` en tu navegador**

No requiere servidor web, funciona directamente desde el navegador.

## 📚 Bibliotecas Utilizadas

- **Leaflet.js** v1.9.4 - Mapas interactivos
- **Font Awesome** v6.4.0 - Iconos
- **OpenStreetMap** - Tiles de mapa

Todas las bibliotecas se cargan desde CDN, no requieren instalación.

## 💾 Almacenamiento de Datos

Los datos se guardan automáticamente en **localStorage** del navegador:
- `laboulaye_marcadores`: Array de marcadores
- `laboulaye_video`: ID del video institucional

### Datos Iniciales

El sistema incluye 3 marcadores de ejemplo:
1. Plaza 25 de Mayo
2. Palacio Municipal
3. Escuela Domingo F. Sarmiento

## 🎯 Uso del Sistema

### Pantalla Principal
Tres opciones principales:
- **Administrador**: Acceso al panel de gestión
- **Video Institucional**: Ver video de la municipalidad
- **Mapa Interactivo**: Explorar puntos de interés

### Panel de Administración

#### Agregar Marcador
1. Clic en "Agregar Nuevo Marcador"
2. Completar formulario:
   - Nombre del lugar
   - Coordenadas (lat, lng)
   - ID de video de YouTube
   - Información (soporta HTML)
3. Guardar

#### Editar Marcador
1. Clic en botón "Editar" en la tabla
2. Modificar datos
3. Guardar cambios

#### Eliminar Marcador
1. Clic en botón "Eliminar"
2. Confirmar acción

#### Configurar Video Institucional
1. Ir a sección "Video Institucional"
2. Ingresar ID del video de YouTube
3. Guardar

### Mapa Interactivo

#### Interactuar con Marcadores
1. Clic en un marcador del mapa
2. Aparece popup con dos opciones:
   - **Información**: Ver detalles del lugar
   - **Ver video**: Reproducir video en modal

## 🔧 Personalización

### Cambiar Colores
Edita `styles.css`, busca:
```css
/* Gradiente principal */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Cambiar Centro del Mapa
Edita `script.js`, línea:
```javascript
const latLng = [-34.1267, -63.3833]; // Laboulaye
```

### Modificar Datos Iniciales
Edita `script.js`, función `inicializarDatos()`:
```javascript
function inicializarDatos() {
    marcadores = [
        // Tus marcadores aquí
    ];
}
```

## 📱 Responsive Design

El sistema es completamente responsive:
- ✅ Desktop
- ✅ Tablet
- ✅ Mobile

## 🌐 Navegadores Compatibles

- ✅ Chrome / Edge (recomendado)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

Requiere soporte para:
- localStorage
- CSS Grid
- Flexbox
- ES6+

## 🎨 Formato de Información HTML

Puedes usar las siguientes etiquetas en el campo "Información":

```html
<h3>Título</h3>
<p>Párrafo de texto</p>
<strong>Texto en negrita</strong>
<ul>
  <li>Item de lista</li>
  <li>Otro item</li>
</ul>
```

## 🗺️ Obtener Coordenadas

### Método 1: Google Maps
1. Busca el lugar en Google Maps
2. Clic derecho en el punto exacto
3. Selecciona las coordenadas para copiar

### Método 2: OpenStreetMap
1. Ve a openstreetmap.org
2. Busca el lugar
3. Clic derecho → "Mostrar dirección"
4. Copia lat y lng

## 📹 Obtener ID de Video de YouTube

De una URL como:
```
https://www.youtube.com/watch?v=dQw4w9WgXcQ
```

El ID es: `dQw4w9WgXcQ`

## 🔒 Seguridad

- Los datos se almacenan localmente en el navegador
- No hay conexión a servidor
- Los datos persisten por navegador/dispositivo
- Para backup: exporta localStorage manualmente

## 🐛 Solución de Problemas

### Los datos no se guardan
- Verifica que localStorage esté habilitado
- Revisa la consola del navegador (F12)
- Modo incógnito puede bloquear localStorage

### El mapa no carga
- Verifica conexión a internet
- Revisa que Leaflet.js esté cargando
- Abre consola (F12) para ver errores

### Videos no se reproducen
- Verifica el ID del video
- Asegúrate que el video sea público
- Revisa que YouTube permita embeber el video

## 📝 Licencia

Este proyecto es de código abierto y puede ser usado libremente.

## 👥 Créditos

- **Leaflet**: https://leafletjs.com/
- **Font Awesome**: https://fontawesome.com/
- **OpenStreetMap**: https://www.openstreetmap.org/

## 📧 Soporte

Para preguntas o problemas, revisa:
1. Este README
2. Consola del navegador (F12)
3. Documentación de Leaflet.js

---

**Municipalidad de Laboulaye, Córdoba, Argentina** 🇦🇷
