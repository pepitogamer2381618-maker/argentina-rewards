const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");

initializeApp();
const db = getFirestore();

/**
 * Returns the authenticated user's server-owned account data and published
 * surveys. The client never supplies or edits a balance.
 */
exports.getMyDashboard = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "Iniciá sesión para continuar.");
  }

  const uid = request.auth.uid;
  const userRef = db.collection("users").doc(uid);
  const userSnap = await userRef.get();

  if (!userSnap.exists) {
    await userRef.create({
      createdAt: FieldValue.serverTimestamp(),
      status: "active"
    });
  }

  const surveysSnap = await db.collection("surveys")
    .where("status", "==", "active")
    .limit(20)
    .get();

  const surveys = surveysSnap.docs.map((doc) => ({
    id: doc.id,
    title: String(doc.get("title") || "Encuesta"),
    description: String(doc.get("description") || ""),
    provider: String(doc.get("provider") || "Proveedor verificado"),
    rewardLabel: String(doc.get("rewardLabel") || "Recompensa no disponible")
  }));

  const refreshedUser = await userRef.get();

  return {
    account: {
      status: refreshedUser.get("status") || "active",
      balanceStatus: "unavailable",
      balance: null
    },
    surveys,
    withdrawalsEnabled: false,
    message: "Las recompensas y los retiros se habilitarán cuando haya proveedores y fondos verificados."
  };
});

/**
 * Intentionally closed. This endpoint does not collect bank details and
 * cannot transfer money. It stays disabled until an authorized payment
 * provider, funding, legal checks and adult operational oversight exist.
 */
exports.createWithdrawalRequest = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "Iniciá sesión para continuar.");
  }

  throw new HttpsError(
    "failed-precondition",
    "Los retiros todavía no están habilitados: falta integrar un proveedor de pagos autorizado y verificar fondos."
  );
});
