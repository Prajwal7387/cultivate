import axios from 'axios';

const API_ROOT = (import.meta.env.VITE_API_BASE || "http://localhost:4000").replace(/\/+$/, "");
const BASE_URL = `${API_ROOT}/api/escrow`;

/**
 * Escrow API Service
 * Integrated with Cultiv8 Backend Escrow Routes
 */

export async function initiateEscrow(listingId, farmerId, buyerId, amount) {
  const response = await axios.post(`${BASE_URL}/initiate`, {
    listing_id: listingId,
    farmer_id: farmerId,
    buyer_id: buyerId,
    amount: Number(amount)
  });
  return response.data;
}

export async function markDelivered(escrowId) {
  const response = await axios.post(`${BASE_URL}/deliver/${escrowId}`);
  return response.data;
}

export async function releaseEscrow(escrowId) {
  const response = await axios.post(`${BASE_URL}/release/${escrowId}`);
  return response.data;
}

export async function getEscrowStatus(listingId) {
  try {
    const response = await axios.get(`${BASE_URL}/listing/${listingId}`);
    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 404) return { success: false, data: null };
    console.error("Escrow Service Error [getStatus]:", error);
    throw error;
  }
}
