# Regla: Proceso de Despliegue a GitHub y Producción (DigitalOcean)

## Directiva de Seguridad Principal
Cualquier agente que trabaje en este repositorio debe respetar este protocolo:
1. **SIEMPRE solicitar autorización explícita al usuario** antes de subir cambios a GitHub o desplegar a producción.
2. No realizar `git push` ni despliegues hasta que el usuario responda afirmativamente.

## Protocolo de Ejecución Autorizado
Al recibir la confirmación del usuario:
1. `npm run build` (asegurar compilación exitosa 0 errores).
2. Actualizar registro en `README.md` y `HISTORIAL.md`.
3. `git add .` -> `git commit -m "..."` -> `git push origin main`.
4. El push a `main` dispara automáticamente el despliegue en el Droplet de DigitalOcean (`192.241.130.145`, `/var/www/solucion-digital-360`, PM2 `solucion360` en puerto `3005`) mediante `.github/workflows/deploy.yml` (`git pull`, `npm run build` y `pm2 restart solucion360`).
5. Verificar respuesta 200 en `https://solucion360.viccom.com.mx`.
6. Entregar confirmación con el enlace de producción.
