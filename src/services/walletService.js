import api from "./api";

/* ===========================
   Wallet
=========================== */

export const getWalletBalance = async () => {
  const { data } = await api.get("/api/wallet/balance");
  return data;
};

/* ===========================
   QR Code
=========================== */

export const getAdminQR = async () => {
  const { data } = await api.get("/api/wallet/admin-payment-qr");
  return data;
};

/* ===========================
   Credit Request
=========================== */

export const createCreditRequest = async (formData) => {
  const { data } = await api.post(
    "/api/wallet/credit-request",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return data;
};

export const getCreditRequests = async () => {
  const { data } = await api.get("/api/wallet/credit-requests");
  return data;
};

/* ===========================
   Withdrawal
=========================== */

export const createWithdrawalRequest = async (payload) => {
  const { data } = await api.post(
    "/api/wallet/withdrawal-request",
    payload
  );

  return data;
};

export const getWithdrawalRequests = async () => {
  const { data } = await api.get(
    "/api/wallet/withdrawal-requests"
  );

  return data;
};

/* ===========================
   Transactions
=========================== */

export const getTransactions = async (
  limit = 50,
  offset = 0
) => {
  const { data } = await api.get("/api/wallet/transactions", {
    params: {
      limit,
      offset,
    },
  });

  return data;
};