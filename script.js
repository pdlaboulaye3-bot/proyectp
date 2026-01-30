// ===== SISTEMA DE ALMACENAMIENTO =====
const STORAGE_KEY = 'laboulaye_marcadores';
const VIDEO_KEY = 'laboulaye_video';

// ===== DATOS GLOBALES =====
let marcadores = [];
let videoInstitucional = 'dQw4w9WgXcQ';
let editandoIndex = -1;
let mapa = null;
let marcadoresMapa = [];

// ===== FUNCIONES DE PERSISTENCIA =====
function guardarEnLocalStorage() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(marcadores));
        localStorage.setItem(VIDEO_KEY, videoInstitucional);
        console.log('✅ Datos guardados en localStorage');
    } catch (e) {
        console.error('❌ Error al guardar en localStorage:', e);
        alert('Error al guardar los datos. Verifica que tu navegador permita localStorage.');
    }
}

function cargarDeLocalStorage() {
    try {
        const marcadoresGuardados = localStorage.getItem(STORAGE_KEY);
        const videoGuardado = localStorage.getItem(VIDEO_KEY);
        
        if (marcadoresGuardados) {
            marcadores = JSON.parse(marcadoresGuardados);
            console.log('✅ Marcadores cargados:', marcadores.length);
        } else {
            // Si no hay datos guardados, inicializar con datos de ejemplo
            inicializarDatos();
            guardarEnLocalStorage();
        }
        
        if (videoGuardado) {
            videoInstitucional = videoGuardado;
        }
    } catch (e) {
        console.error('❌ Error al cargar de localStorage:', e);
        inicializarDatos();
    }
}

// ===== INICIALIZAR DATOS DE EJEMPLO (solo primera vez) =====
function inicializarDatos() {
    marcadores = [
        {
            id: 1,
            nombre: 'Plaza 25 de Mayo',
            lat: -34.1267,
            lng: -63.3833,
            videoId: 'dQw4w9WgXcQ',
            info: `<h3>Plaza 25 de Mayo</h3>
<p>La Plaza 25 de Mayo es el corazón histórico y social de Laboulaye.</p>
<p><strong>Características:</strong></p>
<ul>
    <li>Monumento a la Bandera</li>
    <li>Área de juegos infantiles</li>
    <li>Espacios verdes y bancos</li>
</ul>`
        },
        {
            id: 2,
            nombre: 'Palacio Municipal',
            lat: -34.1250,
            lng: -63.3820,
            videoId: 'dQw4w9WgXcQ',
            info: `<h3>Palacio Municipal de Laboulaye</h3>
<p>El edificio municipal es la sede del gobierno local.</p>
<p><strong>Servicios disponibles:</strong></p>
<ul>
    <li>Oficina de atención al ciudadano</li>
    <li>Registro civil</li>
    <li>Tesorería municipal</li>
</ul>`
        },
        {
            id: 3,
            nombre: 'Escuela Domingo F. Sarmiento',
            lat: -34.1290,
            lng: -63.3850,
            videoId: 'dQw4w9WgXcQ',
            info: `<h3>Escuela Domingo Faustino Sarmiento</h3>
<p>Institución educativa con más de 80 años de trayectoria.</p>
<p><strong>Niveles educativos:</strong></p>
<ul>
    <li>Nivel Inicial</li>
    <li>Nivel Primario</li>
</ul>`
        }
    ];
}

// ===== INICIALIZAR AL CARGAR LA PÁGINA =====
window.addEventListener('DOMContentLoaded', function() {
    cargarDeLocalStorage();
    actualizarEstadisticas();
    console.log('🚀 Sistema inicializado correctamente');
});

// ===== NAVEGACIÓN =====
function mostrarAdmin() {
    document.getElementById('pantalla-principal').style.display = 'none';
    document.getElementById('seccion-admin').classList.add('activa');
    cargarTabla();
    cargarVideoInstitucional();
}

function mostrarVideo() {
    document.getElementById('pantalla-principal').style.display = 'none';
    document.getElementById('seccion-video').classList.add('activa');
    
    // Cargar video institucional
    const iframe = document.getElementById('iframe-video-principal');
    iframe.src = `https://www.youtube.com/embed/${videoInstitucional}`;
}

function mostrarMapa() {
    document.getElementById('pantalla-principal').style.display = 'none';
    document.getElementById('seccion-mapa').classList.add('activa');
    
    if (!mapa) {
        inicializarMapa();
    } else {
        actualizarMarcadoresMapa();
    }
}

function volverInicio() {
    document.getElementById('pantalla-principal').style.display = 'flex';
    document.getElementById('seccion-admin').classList.remove('activa');
    document.getElementById('seccion-video').classList.remove('activa');
    document.getElementById('seccion-mapa').classList.remove('activa');
    
    // Limpiar iframe de video
    const iframe = document.getElementById('iframe-video-principal');
    iframe.src = '';
}

// ===== ESTADÍSTICAS =====
function actualizarEstadisticas() {
    document.getElementById('total-marcadores').textContent = marcadores.length;
    document.getElementById('total-videos').textContent = marcadores.length + 1;
    document.getElementById('ultima-actualizacion').textContent = new Date().toLocaleDateString('es-AR');
}

// ===== TABLA DE MARCADORES =====
function cargarTabla() {
    const tbody = document.getElementById('tabla-body');
    tbody.innerHTML = '';

    if (marcadores.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="no-data">
                    <i class="fas fa-inbox" style="font-size: 3rem; color: #ddd; margin-bottom: 10px;"></i>
                    <p>No hay marcadores todavía</p>
                    <p style="font-size: 0.9rem; color: #999;">Haz clic en "Agregar Nuevo Marcador" para comenzar</p>
                </td>
            </tr>
        `;
        return;
    }

    marcadores.forEach((marcador, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${index + 1}</strong></td>
            <td><strong>${marcador.nombre}</strong></td>
            <td><small>${marcador.lat.toFixed(4)}, ${marcador.lng.toFixed(4)}</small></td>
            <td><span class="badge badge-activo"><i class="fas fa-check"></i> Activo</span></td>
            <td class="acciones-tabla">
                <button class="boton-ver" onclick="verDetalles(${index})">
                    <i class="fas fa-eye"></i> Ver
                </button>
                <button class="boton-editar" onclick="editarMarcador(${index})">
                    <i class="fas fa-edit"></i> Editar
                </button>
                <button class="boton-eliminar" onclick="eliminarMarcador(${index})">
                    <i class="fas fa-trash"></i> Eliminar
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// ===== MODALES FORMULARIO =====
function abrirModalAgregar() {
    editandoIndex = -1;
    document.getElementById('modal-titulo').innerHTML = '<i class="fas fa-plus-circle"></i> Agregar Nuevo Marcador';
    document.getElementById('form-nombre').value = '';
    document.getElementById('form-latitud').value = '';
    document.getElementById('form-longitud').value = '';
    document.getElementById('form-video').value = '';
    document.getElementById('form-info').value = '';
    document.getElementById('modal-formulario').classList.add('activo');
}

function editarMarcador(index) {
    editandoIndex = index;
    const marcador = marcadores[index];
    
    document.getElementById('modal-titulo').innerHTML = '<i class="fas fa-edit"></i> Editar Marcador';
    document.getElementById('form-nombre').value = marcador.nombre;
    document.getElementById('form-latitud').value = marcador.lat;
    document.getElementById('form-longitud').value = marcador.lng;
    document.getElementById('form-video').value = marcador.videoId;
    document.getElementById('form-info').value = marcador.info;
    
    document.getElementById('modal-formulario').classList.add('activo');
}

function cerrarModal() {
    document.getElementById('modal-formulario').classList.remove('activo');
}

function guardarMarcador() {
    const nombre = document.getElementById('form-nombre').value.trim();
    const lat = parseFloat(document.getElementById('form-latitud').value);
    const lng = parseFloat(document.getElementById('form-longitud').value);
    const videoId = document.getElementById('form-video').value.trim();
    const info = document.getElementById('form-info').value.trim();

    if (!nombre || !lat || !lng || !videoId || !info) {
        alert('Por favor, completa todos los campos obligatorios');
        return;
    }

    if (isNaN(lat) || isNaN(lng)) {
        alert('Las coordenadas deben ser números válidos');
        return;
    }

    const nuevoMarcador = {
        id: editandoIndex === -1 ? (marcadores.length > 0 ? Math.max(...marcadores.map(m => m.id)) + 1 : 1) : marcadores[editandoIndex].id,
        nombre: nombre,
        lat: lat,
        lng: lng,
        videoId: videoId,
        info: info
    };

    if (editandoIndex === -1) {
        marcadores.push(nuevoMarcador);
        mostrarMensajeExito('✅ Marcador agregado y guardado exitosamente');
    } else {
        marcadores[editandoIndex] = nuevoMarcador;
        mostrarMensajeExito('✅ Marcador actualizado y guardado exitosamente');
    }

    // *** GUARDAR EN LOCALSTORAGE ***
    guardarEnLocalStorage();

    cerrarModal();
    cargarTabla();
    actualizarEstadisticas();
    
    // Actualizar mapa si está activo
    if (mapa) {
        actualizarMarcadoresMapa();
    }
}

function eliminarMarcador(index) {
    if (confirm('¿Estás seguro de que deseas eliminar este marcador?')) {
        marcadores.splice(index, 1);
        
        // *** GUARDAR EN LOCALSTORAGE ***
        guardarEnLocalStorage();
        
        mostrarMensajeExito('✅ Marcador eliminado y guardado exitosamente');
        cargarTabla();
        actualizarEstadisticas();
        
        if (mapa) {
            actualizarMarcadoresMapa();
        }
    }
}

function verDetalles(index) {
    const marcador = marcadores[index];
    const contenido = document.getElementById('detalles-contenido');
    
    contenido.innerHTML = `
        <div style="margin-bottom: 20px;">
            <h3 style="color: #667eea; margin-bottom: 15px;">${marcador.nombre}</h3>
            <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 15px;">
                <p><strong><i class="fas fa-map-marker-alt"></i> Coordenadas:</strong></p>
                <p>Latitud: ${marcador.lat}</p>
                <p>Longitud: ${marcador.lng}</p>
            </div>
            <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 15px;">
                <p><strong><i class="fas fa-video"></i> Video ID:</strong> ${marcador.videoId}</p>
            </div>
            <div style="margin-top: 20px;">
                <h4 style="color: #667eea; margin-bottom: 10px;">Información:</h4>
                ${marcador.info}
            </div>
        </div>
    `;
    
    document.getElementById('modal-detalles').classList.add('activo');
}

function cerrarModalDetalles() {
    document.getElementById('modal-detalles').classList.remove('activo');
}

// ===== VIDEO INSTITUCIONAL =====
function cargarVideoInstitucional() {
    document.getElementById('video-institucional').value = videoInstitucional;
}

function guardarVideoInstitucional() {
    const nuevoVideo = document.getElementById('video-institucional').value.trim();
    
    if (!nuevoVideo) {
        alert('Por favor, ingresa un ID de video válido');
        return;
    }
    
    videoInstitucional = nuevoVideo;
    
    // *** GUARDAR EN LOCALSTORAGE ***
    guardarEnLocalStorage();
    
    mostrarMensajeExito('✅ Video institucional actualizado y guardado exitosamente');
}

// ===== MENSAJES =====
function mostrarMensajeExito(mensaje) {
    const mensajeExito = document.getElementById('mensaje-exito');
    document.getElementById('texto-exito').textContent = mensaje;
    mensajeExito.style.display = 'block';
    
    setTimeout(() => {
        mensajeExito.style.display = 'none';
    }, 3000);
}

// ===== MAPA =====
function inicializarMapa() {
    const latLng = [-34.1267, -63.3833];
    
    mapa = L.map('mapa').setView(latLng, 14);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(mapa);

    actualizarMarcadoresMapa();
}

function actualizarMarcadoresMapa() {
    // Limpiar marcadores existentes
    marcadoresMapa.forEach(m => mapa.removeLayer(m));
    marcadoresMapa = [];

    // Agregar nuevos marcadores
    marcadores.forEach((marcador) => {
        const marker = L.marker([marcador.lat, marcador.lng]).addTo(mapa);
        
        const popupContent = `
            <div class="popup-titulo">${marcador.nombre}</div>
            <div class="botones-popup">
                <button class="boton-popup info" onclick='abrirInfoModal(${JSON.stringify(marcador.nombre)}, ${JSON.stringify(marcador.info)})'>
                    <i class="fas fa-info-circle"></i>
                    Información
                </button>
                <button class="boton-popup" onclick='abrirVideoModal(${JSON.stringify(marcador.nombre)}, ${JSON.stringify(marcador.videoId)})'>
                    <i class="fas fa-play"></i>
                    Ver video
                </button>
            </div>
        `;
        
        marker.bindPopup(popupContent, { maxWidth: 300 });
        marcadoresMapa.push(marker);
    });
}

// ===== MODAL VIDEO =====
function abrirVideoModal(titulo, videoId) {
    const modal = document.getElementById('modal-video');
    const modalTitulo = document.getElementById('modal-video-titulo');
    const videoWrapper = document.getElementById('modal-video-wrapper');
    
    modalTitulo.textContent = titulo;
    videoWrapper.innerHTML = `
        <iframe 
            src="https://www.youtube.com/embed/${videoId}" 
            frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowfullscreen>
        </iframe>
    `;
    
    modal.classList.add('activo');
}

function cerrarModalVideo() {
    const modal = document.getElementById('modal-video');
    const videoWrapper = document.getElementById('modal-video-wrapper');
    videoWrapper.innerHTML = '';
    modal.classList.remove('activo');
}

// ===== MODAL INFORMACIÓN =====
function abrirInfoModal(titulo, infoHTML) {
    const modal = document.getElementById('modal-info');
    const modalTitulo = document.getElementById('modal-info-titulo');
    const infoContenido = document.getElementById('modal-info-contenido');
    
    modalTitulo.textContent = titulo;
    infoContenido.innerHTML = infoHTML;
    
    modal.classList.add('activo');
}

function cerrarModalInfo() {
    const modal = document.getElementById('modal-info');
    modal.classList.remove('activo');
}

// ===== CERRAR MODALES AL HACER CLIC FUERA =====
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('activo');
        
        // Detener videos si se cierra el modal
        if (event.target.id === 'modal-video') {
            document.getElementById('modal-video-wrapper').innerHTML = '';
        }
    }
}
