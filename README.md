# FocusTime v1.1
Aplicación estática sin dependencias. Ejecutar desde esta carpeta: `python -m http.server 8000` y abrir http://localhost:8000. Para producción servir todos los archivos con Nginx y HTTPS. Instalar desde el menú del navegador (en iOS, Compartir > Añadir a pantalla de inicio). El modo offline requiere una primera carga exitosa. Los descansos quedan listos para iniciar manualmente. Saltar no registra una sesión. Datos locales en localStorage; exportación JSON sin importación en esta versión. Las alarmas no están garantizadas con la aplicación cerrada o suspendida. No hay sincronización ni backend.

## Novedades
Cuatro vistas con navegación por hash, menú lateral y barra inferior móvil. El temporizador permanece activo entre vistas. Se conserva la clave localStorage de v1.0 para mantener datos en el mismo origen.
