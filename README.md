# 🇦🇷 Argentina Rewards

Prototipo web educativo de encuestas y puntos virtuales.

## Qué incluye
- Diseño adaptable a celulares.
- Tres encuestas ficticias.
- Saldo e historial guardados localmente en el navegador.
- Menú ⋮ con Inicio, Historial, Canje de demostración y Acerca de.
- Simulación de solicitud de canje sin transferencias.

## Importante
**Esta versión no paga dinero ni entrega premios reales.** ARP son puntos ficticios sin valor monetario. Google Wallet y Personal Pay aparecen únicamente como ejemplos visuales; no existe integración con esos servicios. No se solicitan ni almacenan correos, contraseñas o datos bancarios.

## Publicar con GitHub Pages
1. Abrí Settings → Pages en el repositorio.
2. En Build and deployment, elegí Deploy from a branch.
3. Elegí la rama `main` y la carpeta `/ (root)`.
4. Guardá y esperá a que GitHub Pages publique el sitio.

Los datos de la demo se guardan en el almacenamiento local del navegador y no se sincronizan entre dispositivos.

## Preparación del backend Firebase
Se añadieron `firebase-config.example.js`, `firestore.rules` y `BACKEND_SETUP.md` como base de integración. El backend aún no está activado: hacen falta un proyecto Firebase, configuración y funciones de servidor. Las reglas bloquean escrituras desde el cliente para proteger los saldos.
