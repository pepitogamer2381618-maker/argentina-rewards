// Plantilla pública. Copiá estos valores desde la configuración de tu app web en Firebase.
// NO pongas claves privadas, contraseñas ni credenciales de cuentas de servicio aquí.
export const firebaseConfig = {
  apiKey: "REEMPLAZAR_CON_API_KEY_WEB",
  authDomain: "TU_PROYECTO.firebaseapp.com",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_PROYECTO.firebasestorage.app",
  messagingSenderId: "TU_MESSAGING_SENDER_ID",
  appId: "TU_APP_ID"
};

export const firebaseReady = Object.values(firebaseConfig).every(
  value => typeof value === "string" &&
    value.length > 0 &&
    !value.startsWith("REEMPLAZAR") &&
    !value.startsWith("TU_")
);
