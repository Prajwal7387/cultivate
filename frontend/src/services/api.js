/**
 * API Service for Cultiv8
 *
 * Centralizes outgoing HTTP requests to the backend server.
 */

const BASE_URL = (import.meta.env.VITE_API_BASE || "http://localhost:4000").replace(/\/+$/, "");

async function handleResponse(response) {
  const json = await response.json().catch(() => ({}));

  if (!response.ok || json.success === false) {
    const errorMessage = json.error || json.message || `API Error: ${response.status} ${response.statusText}`;
    throw new Error(errorMessage);
  }

  return json.data !== undefined ? json.data : json;
}

export async function getListings() {
  const response = await fetch(`${BASE_URL}/api/listings`);
  return await handleResponse(response);
}

export async function getListingById(id) {
  const response = await fetch(`${BASE_URL}/api/listings/${id}`);
  return await handleResponse(response);
}

export async function createListing(payload) {
  const response = await fetch(`${BASE_URL}/api/listings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return await handleResponse(response);
}

export async function getTrustProfile(farmerId) {
  const response = await fetch(`${BASE_URL}/api/trust/profile/${farmerId}`);
  return await handleResponse(response);
}

export async function getChatThreads() {
  const response = await fetch(`${BASE_URL}/api/chat/threads`);
  return await handleResponse(response);
}

export async function getOrCreateThread(listingId, farmerId, buyerId, meta = {}) {
  const response = await fetch(`${BASE_URL}/api/chat/thread`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      listing_id: listingId,
      farmer_id: farmerId,
      buyer_id: buyerId,
      listing_title: meta.crop_name,
      listing_price: meta.expected_price,
      listing_quantity: meta.quantity,
      listing_unit: meta.unit
    })
  });
  return await handleResponse(response);
}

export async function getMessages(threadId) {
  const response = await fetch(`${BASE_URL}/api/chat/messages/${threadId}`);
  return await handleResponse(response);
}

export async function sendMessage(payload) {
  const response = await fetch(`${BASE_URL}/api/chat/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return await handleResponse(response);
}

export async function respondToOffer(messageId, action) {
  const response = await fetch(`${BASE_URL}/api/chat/messages/${messageId}/respond`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action })
  });
  return await handleResponse(response);
}

export async function getKnowledge(params = {}) {
  const query = new URLSearchParams(params).toString();
  const response = await fetch(`${BASE_URL}/api/knowledge?${query}`);
  return await handleResponse(response);
}

export async function getMarketPrices(commodity, market = "") {
  const params = new URLSearchParams({ commodity });
  if (market) params.set("market", market);
  const response = await fetch(`${BASE_URL}/api/market-prices?${params.toString()}`);
  return await handleResponse(response);
}

// ==================== ESCROW PAYMENT API ====================

export async function createEscrowOrder(buyerId, farmerId, cropId, amount) {
  const response = await fetch(`${BASE_URL}/api/escrow/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ buyerId, farmerId, cropId, amount })
  });
  return await handleResponse(response);
}

export async function confirmPaymentSuccess(orderId, paymentId, signature) {
  const response = await fetch(`${BASE_URL}/api/escrow/payment-success`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ orderId, paymentId, signature })
  });
  return await handleResponse(response);
}

export async function confirmDelivery(escrowId) {
  const response = await fetch(`${BASE_URL}/api/escrow/confirm-delivery`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ escrowId })
  });
  return await handleResponse(response);
}

export async function getEscrowStatus(escrowId) {
  const response = await fetch(`${BASE_URL}/api/escrow/status/${escrowId}`);
  return await handleResponse(response);
}
