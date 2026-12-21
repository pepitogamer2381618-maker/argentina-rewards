# 🇦🇷 Argentina Rewards

Interfaz web de Argentina Rewards con una base de backend Firebase preparada.

## Estado real
- Se agregó el código de Firebase Cloud Functions.
- Se agregó configuración de despliegue para Functions y Firestore.
- La función de panel requiere autenticación.
- Las reglas impiden que el cliente modifique saldos.
- No hay encuestas remuneradas conectadas ni pagos reales.
- Los retiros siguen desactivados.

## Arquitectura
- GitHub: guarda el código.
- GitHub Pages: publica la interfaz estática.
- Firebase Authentication: gestiona las cuentas.
- Cloud Firestore: guarda perfiles y encuestas publicadas.
- Firebase Cloud Functions: ejecuta operaciones confiables en el servidor.

## Antes de usarlo
El backend todavía debe desplegarse en un proyecto Firebase y la interfaz debe conectarse a Firebase Authentication y Functions. Seguí [BACKEND_SETUP.md](BACKEND_SETUP.md). La creación y administración de cuentas y cualquier actividad financiera deben contar con supervisión adulta responsable y cumplir los requisitos aplicables.

No hay que subir claves privadas, contraseñas, códigos 2SV ni datos bancarios a GitHub. No se habilitarán retiros sin proveedor de pagos autorizado y fondos verificados.
