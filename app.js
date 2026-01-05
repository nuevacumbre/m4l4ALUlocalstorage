'use strict';
let historialLocalizaciones = []; // array para almacenar localizaciones de usuario

function generarIdSesion() {
    return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function inicializarSesion() {
    // Generar o recuperar ID de sesión
    let userId = localStorage.getItem('userId');
    if (!userId) {
        userId = generarIdSesion();
        localStorage.setItem('userId', userId);
    }

    // Simular IP (en producción: fetch real IP)
    const ips = ['192.168.1.15', '10.0.0.88', '172.16.0.42'];
    const userIP = ips[Math.floor(Math.random() * ips.length)];

    // Mostrar datos de sesión
    document.getElementById('userId').textContent = userId;
    document.getElementById('userIP').textContent = userIP;
    document.getElementById('sessionTime').textContent = new Date().toLocaleString('es-CL');


    // MÓDULO 4: Cargar historial desde LocalStorage
    const historialGuardado = localStorage.getItem(`historial_${userId}`);
    if (historialGuardado) {
        historialLocalizaciones = JSON.parse(historialGuardado);
        mostrarHistorial();
    }
}

function buscarLocalizacion() {
    const ubicacion = document.getElementById('locationInput').value.trim();
    
    if (!ubicacion) {
        alert('❌ Ingresa una localización');
        return;
    }

    // MÓDULO 4: Simular datos de geolocalización (en prod: API real)
    const coordenadas = {
        lat: (Math.random() * 40 - 20).toFixed(4),  // -20 a 20
        lng: (Math.random() * 80 - 40).toFixed(4)   // -40 a 40
    };

    // MÓDULO 4: Crear objeto de localización
    const localizacion = {
        id: Date.now(),
        nombre: ubicacion,
        coordenadas: coordenadas,
        timestamp: new Date().toLocaleString('es-CL'),
        userId: localStorage.getItem('userId')
    };

    // MÓDULO 4: Agregar al inicio del arreglo (más reciente primero)
    historialLocalizaciones.unshift(localizacion);
    
    // MÓDULO 4: Limitar a últimas 10 localizaciones
    if (historialLocalizaciones.length > 10) {
        historialLocalizaciones = historialLocalizaciones.slice(0, 10);
    }

    // MÓDULO 4: Guardar en LocalStorage
    localStorage.setItem(`historial_${localizacion.userId}`, JSON.stringify(historialLocalizaciones));
    
    // Actualizar UI
    document.getElementById('locationInput').value = '';
    mostrarHistorial();
    mostrarNotificacion(`✅ Localización "${ubicacion}" agregada`);
}

function mostrarHistorial() {
    const contenedor = document.getElementById('historialList');
    const contador = document.getElementById('historialCount');
    
    contador.textContent = historialLocalizaciones.length;
    
    if (historialLocalizaciones.length === 0) {
        contenedor.innerHTML = '<p style="text-align: center; color: #666;">No hay localizaciones guardadas</p>';
        return;
    }

    contenedor.innerHTML = historialLocalizaciones.map(loc => `
        <div class="historial-item">
            <div>
                <strong>${loc.nombre}</strong><br>
                <small>📍 ${loc.coordenadas.lat}, ${loc.coordenadas.lng}</small>
            </div>
            <div style="text-align: right;">
                <small>${loc.timestamp}</small>
            </div>
        </div>
    `).join('');
}

// MÓDULO 4: Limpiar historial de usuario específico
function limpiarHistorial() {
    const userId = localStorage.getItem('userId');
    const confirmacion = confirm('🗑️ ¿Limpiar todo el historial de este usuario?');
    
    if (confirmacion) {
        historialLocalizaciones = [];
        localStorage.removeItem(`historial_${userId}`);
        mostrarHistorial();
        mostrarNotificacion('✅ Historial limpiado');
    }
}

// MÓDULO 4: Notificaciones toast
function mostrarNotificacion(mensaje) {
    const notificacion = document.createElement('div');
    notificacion.textContent = mensaje;
    notificacion.style.cssText = `
        position: fixed; top: 20px; right: 20px; background: #28a745;
        color: white; padding: 15px 20px; border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2); z-index: 1000;
        animation: slideInRight 0.3s ease;
    `;
    document.body.appendChild(notificacion);
    
    setTimeout(() => {
        notificacion.remove();
    }, 3000);
}

// MÓDULO 5: Inicialización al cargar página
document.addEventListener('DOMContentLoaded', function() {
    inicializarSesion();
    
    // Enter en input
    document.getElementById('locationInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') buscarLocalizacion();
    });
});

// CSS animación (Módulo 3)
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
`;
document.head.appendChild(style);