# Preparación del backend de Argentina Rewards

Este repositorio contiene el punto de partida para conectar Firebase. **Todavía no hay encuestas remuneradas ni pagos reales.**

## Qué falta para activar el backend

1. Crear un proyecto Firebase bajo supervisión de una persona adulta responsable.
2. Registrar una aplicación web y copiar su configuración pública a partir de `firebase-config.example.js`.
3. Activar Firebase Authentication y elegir un método de acceso adecuado.
4. Crear Firestore y publicar las reglas de `firestore.rules`.
5. Desarrollar y desplegar funciones de servidor para validar encuestas y calcular puntos. El saldo nunca debe aceptarse desde el navegador.
6. Contratar o integrar un proveedor legítimo de encuestas que autorice recompensas en Argentina.
7. Definir un proceso de revisión de solicitudes y confirmar fondos disponibles antes de ofrecer retiros.

## Seguridad

- No guardar contraseñas, claves privadas ni datos bancarios en GitHub.
- No aceptar un saldo enviado por el teléfono como prueba de puntos ganados.
- No prometer retiros hasta tener proveedor, fondos y un procesador de pagos autorizado.
- Las reglas actuales bloquean escrituras desde la app. Esto es intencional: evita que alguien se invente puntos o solicitudes mientras no exista un backend validado.

## Estado actual

La aplicación que ya está publicada sigue siendo una demostración local. Estos archivos preparan la estructura de seguridad, pero por sí solos no activan Firebase, no crean encuestas pagadas y no transfieren dinero.
