/**
 * Produce Listing Data Contract (Frontend)
 * 
 * This file serves as a reference for frontend developers to ensure
 * they are using the correct data structure when building UI components.
 * 
 * NO fetch calls or logic should be added here.
 */

export const ListingContract = {
  // Identity
  id: "",
  farmer_id: "",

  // Produce
  crop_name: "",
  category: "",

  // Quantity
  quantity: 0,
  unit: "",

  // Quality
  grade: "",
  description: "",

  // Pricing
  expected_price: 0,
  currency: "INR",
  negotiable: true,

  // Location
  location: {
    village: "",
    district: "",
    state: "",
    pincode: ""
  },

  // Media
  images: [],

  // Trust
  certification_tags: [],

  // Status
  status: "active", // active | sold | expired

  // Metadata
  created_at: ""
};

/**
 * Helper to get a blank listing object
 */
export const getBlankListing = () => ({ ...ListingContract });
