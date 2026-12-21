# Backend de Argentina Rewards: requisitos para operar

## Estado
La interfaz ya no inventa encuestas, puntos, saldos ni retiros. El servicio real todavía no está conectado.

## ¿Se puede hacer solamente con GitHub?
No. GitHub sirve para alojar el código y GitHub Pages para publicar páginas estáticas. GitHub Actions automatiza tareas, pero no es una API permanente para atender usuarios ni una plataforma de pagos.

## Componentes necesarios
1. **Autenticación:** cuentas seguras para los usuarios.
2. **Base de datos:** perfiles, encuestas publicadas, respuestas verificadas y libro de movimientos.
3. **Proveedor de encuestas:** contrato o API que permita ofrecer encuestas remuneradas en Argentina.
4. **Backend:** valida los callbacks del proveedor, evita respuestas duplicadas y calcula recompensas en el servidor.
5. **Pagos:** proveedor autorizado, revisión de identidad cuando corresponda, controles antifraude y fondos disponibles.
6. **Soporte y privacidad:** política de privacidad, términos, canal de soporte y cumplimiento de las normas aplicables.

## Reglas de seguridad
- El navegador nunca puede decidir cuánto saldo gana una persona.
- No aceptar puntos o importes enviados por el teléfono como prueba de una encuesta completada.
- Validar cada evento del proveedor en el servidor y evitar duplicados.
- No guardar claves privadas, contraseñas, códigos 2SV ni credenciales de pago en archivos públicos.
- No habilitar retiros hasta verificar proveedor, fondos, controles y requisitos legales.
- No pedir al usuario datos bancarios desde esta interfaz sin una integración de pagos legítima y segura.

## Próximo paso técnico
Elegir y configurar un servicio de backend real (por ejemplo, Firebase Functions o un servidor propio) y un proveedor de encuestas que opere legalmente en Argentina. Después se puede conectar esta interfaz mediante endpoints HTTPS. GitHub seguirá alojando el código, pero no reemplaza esos servicios.