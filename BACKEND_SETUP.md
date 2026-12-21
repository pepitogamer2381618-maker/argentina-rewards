# Backend de Argentina Rewards

## Lo que ya está en el repositorio
- Firebase Cloud Functions en `functions/index.js`.
- Función autenticada `getMyDashboard`: crea el perfil inicial y devuelve encuestas publicadas desde Firestore.
- Función `createWithdrawalRequest`: permanece bloqueada deliberadamente hasta integrar pagos autorizados y verificar fondos.
- Reglas de Firestore que impiden que el teléfono modifique saldos o escriba retiros.
- Configuración de Firebase en `firebase.json`.

## Lo que todavía falta
Este backend es una base de servidor, no significa que ya esté desplegado ni que haya encuestas o pagos reales. Para ponerlo en línea hace falta crear un proyecto Firebase, activar Firestore y Authentication, desplegar las funciones y conectar la interfaz web. También hace falta un proveedor de encuestas que opere en Argentina y un procesador de pagos autorizado. No se deben inventar encuestas, saldos ni transferencias.

## Preparación desde una computadora
1. Un adulto responsable debe crear/administrar el proyecto en Firebase y revisar los requisitos de edad, privacidad y pagos.
2. Instalar Firebase CLI y ejecutar `firebase login`.
3. En el directorio del repositorio, copiar `.firebaserc.example` a `.firebaserc` y reemplazar el valor por el ID real del proyecto. No subir credenciales privadas.
4. En Firebase Console, crear la base de datos Firestore y activar Firebase Authentication.
5. Ejecutar `npm --prefix functions install`.
6. Ejecutar `firebase deploy --only functions,firestore:rules`.
7. Revisar los registros y probar primero con cuentas de prueba y datos ficticios claramente identificados.

## Funciones disponibles
- `getMyDashboard`: callable HTTPS; requiere un usuario autenticado. No acepta saldo desde el cliente.
- `createWithdrawalRequest`: callable HTTPS; requiere autenticación y responde que los retiros siguen desactivados. No recibe alias, CBU, CVU ni contraseñas.

## Seguridad
- Nunca guardar contraseñas, códigos 2SV, claves privadas ni credenciales de cuentas de servicio en GitHub.
- No publicar archivos `.env` ni claves privadas.
- No acreditar recompensas por datos enviados por el teléfono. Solo un callback firmado y verificado del proveedor puede iniciar una acreditación.
- No habilitar pagos hasta tener proveedor autorizado, fondos, controles antifraude, términos, política de privacidad y supervisión adulta responsable.
- GitHub aloja el código; Firebase ejecuta el backend. GitHub Pages por sí solo no ejecuta funciones de servidor.
