# Regla: Sincronización con el proyecto Mi cartera

Siempre que se agregue un nuevo módulo, cambio funcional o nueva versión de **Mi cartera** (`c:\xampp\htdocs\Mi cartera`), se debe actualizar:
1. `data/sistemas.ts` (`slug: "mi-cartera-prestamos-android"`) con las nuevas funciones, FAQs y `downloadUrl` del APK.
2. `components/MiCarteraTutorial.tsx` para mantener al día el tutorial interactivo de uso.
3. Compilar con `npm run build` y pedir confirmación explícita antes de hacer `git push origin main` (ver `despliegue.md`).
