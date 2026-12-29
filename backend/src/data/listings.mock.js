/**
 * Mock Produce Listings Data Source
 * 
 * This file contains sample grain listings following the Produce Listing Data Model.
 * Cultiv8 is grain-focused, showcasing major crops for Indian farmers.
 */

const mockListings = [
  {
    id: "lst-001",
    farmer_id: "frm-101",
    crop_name: "Premium Wheat",
    category: "Grains",
    variety: "Sona",
    quantity: 500,
    unit: "kg",
    grade: "Grade A",
    moisture_percentage: 10,
    description: "High-quality Sona Wheat, organically grown in the black soil of Vidarbha. Sun-dried and moisture-free. Excellent for sharbati atta.",
    expected_price: 2400,
    currency: "INR",
    negotiable: true,
    location: {
      village: "Kalmeshwar",
      district: "Nagpur",
      state: "Maharashtra",
      pincode: "441501"
    },
    images: ["https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=400"],
    certification_tags: ["Organic", "FarmFresh", "LabTested"],
    status: "active",
    created_at: "2024-03-20T08:00:00Z"
  },
  {
    id: "lst-002",
    farmer_id: "frm-102",
    crop_name: "Basmati Rice",
    category: "Grains",
    variety: "1121",
    quantity: 2000,
    unit: "kg",
    grade: "Extra Long Grain",
    moisture_percentage: 12,
    description: "Aged 1121 Basmati rice with exceptional aroma and length. Premium export quality. Minimum length 8.35mm.",
    expected_price: 85,
    currency: "INR",
    negotiable: true,
    location: {
      village: "Tarori",
      district: "Karnal",
      state: "Haryana",
      pincode: "132116"
    },
    images: ["https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400"],
    certification_tags: ["Aged", "ExportQuality", "ISO Certified"],
    status: "active",
    created_at: "2024-03-21T09:30:00Z"
  },
  {
    id: "lst-003",
    farmer_id: "frm-103",
    crop_name: "Yellow Maize",
    category: "Grains",
    variety: "Hybrid-900M",
    quantity: 15,
    unit: "quintal",
    grade: "Grade A",
    moisture_percentage: 14,
    description: "High-quality yellow maize, dried and sorted. Ideal for cattle feed and processing. Machine cleaned.",
    expected_price: 1800,
    currency: "INR",
    negotiable: true,
    location: {
      village: "Junnar",
      district: "Pune",
      state: "Maharashtra",
      pincode: "410502"
    },
    images: ["https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&q=80&w=400"],
    certification_tags: ["QualityGrade", "MachineCleaned"],
    status: "active",
    created_at: "2024-03-22T10:15:00Z"
  },
  {
    id: "lst-004",
    farmer_id: "frm-104",
    crop_name: "Yellow Soybean",
    category: "Oilseeds",
    variety: "JS-335",
    quantity: 20,
    unit: "quintal",
    grade: "FAQ",
    moisture_percentage: 9,
    description: "Cleaned and sorted yellow soybean. High oil content, ideal for crushers. Low FM (Foreign Matter).",
    expected_price: 4600,
    currency: "INR",
    negotiable: true,
    location: {
      village: "Kavathe Mahankal",
      district: "Sangli",
      state: "Maharashtra",
      pincode: "416405"
    },
    images: ["/images/soybean.jpg"],
    certification_tags: ["HighOilContent", "LowMoisture"],
    status: "active",
    created_at: "2024-03-23T11:45:00Z"
  },
  {
    id: "lst-005",
    farmer_id: "frm-105",
    crop_name: "Chickpea (Chana)",
    category: "Pulses",
    variety: "Kabuli",
    quantity: 10,
    unit: "quintal",
    grade: "Premium",
    moisture_percentage: 11,
    description: "Premium organic chickpeas, large uniform size. Perfect for export and retail markets. Bold size 12mm.",
    expected_price: 5200,
    currency: "INR",
    negotiable: true,
    location: {
      village: "Latur",
      district: "Latur",
      state: "Maharashtra",
      pincode: "413512"
    },
    images: ["/images/chana.png"],
    certification_tags: ["Organic", "ExportQuality", "BoldSeed"],
    status: "active",
    created_at: "2024-03-24T07:20:00Z"
  }
];

export default mockListings;
