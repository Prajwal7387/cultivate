import React, { useState } from "react";
import { createListing } from "../services/api";
import { useLanguage } from "../i18n/LanguageContext";
import BackButton from "../components/BackButton";
import "../styles/createListing.css";

/**
 * CreateListing Page Component
 * 
 * A form-based interface for farmers to list their produce on the marketplace.
 * Features categorized inputs, real-time validation feedback, and automated redirection.
 */
export default function CreateListing({ goBack, onCreated }) {
    const { t } = useLanguage();

    const districtMap = {
        "Punjab": ["Ludhiana", "Patiala", "Amritsar", "Bathinda", "Firozpur", "Moga", "Sangrur"],
        "Haryana": ["Karnal", "Sirsa", "Hisar", "Ambala", "Fatehabad", "Kurukshetra"],
        "Uttar Pradesh": ["Bareilly", "Agra", "Meerut", "Varanasi", "Lucknow", "Gorakhpur", "Mathura", "Aligarh"],
        "Madhya Pradesh": ["Indore", "Ujjain", "Dewas", "Dhar", "Vidisha", "Sagar", "Hoshangabad", "Rewa"],
        "Maharashtra": ["Pune", "Nagpur", "Nashik", "Aurangabad", "Ahmednagar", "Solapur", "Amravati"],
        "Gujarat": ["Ahmedabad", "Surat", "Rajkot", "Bhavnagar", "Jamnagar", "Mehsana", "Amreli"],
        "Karnataka": ["Bengaluru", "Mysuru", "Dharwad", "Belagavi", "Vijayapura", "Raichur", "Davanagere"],
        "Rajasthan": ["Jaipur", "Udaipur", "Bikaner", "Jodhpur", "Ganganagar", "Hanumangarh", "Kota"],
        "Bihar": ["Patna", "Gaya", "Muzaffarpur", "Purnia", "Begusarai", "Bhagalpur"],
        "Andhra Pradesh": ["Guntur", "Krishna", "Kurnool", "Godavari", "Nellore", "Anantapur"]
    };

    const [form, setForm] = useState({
        crop_name: "",
        category: "Grains",
        variety: "",
        quantity: "",
        unit: "quintal",
        grade: "",
        moisture_percentage: "",
        description: "",
        expected_price: "",
        location: {
            village: "",
            district: "",
            state: "",
            pincode: ""
        }
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    /**
     * Helper to update simple top-level fields
     */
    function updateField(field, value) {
        setForm(prev => ({ ...prev, [field]: value }));
    }

    /**
     * Helper to update nested location fields
     */
    function updateLocation(field, value) {
        setForm(prev => ({
            ...prev,
            location: { ...prev.location, [field]: value }
        }));
    }

    /**
     * Form submission handler with API integration.
     */
    async function handleSubmit(e) {
        e.preventDefault();

        // Simple frontend validation
        if (!form.crop_name || !form.quantity || !form.expected_price || !form.location.district) {
            setError(t("VALIDATION_REQUIRED_FIELDS"));
            return;
        }

        setLoading(true);
        setError("");

        try {
            const created = await createListing(form);
            // Success: inform App.jsx to navigate to the new listing's details
            if (created && created.id) {
                onCreated(created.id, created); // Pass both ID and full data
            } else {
                throw new Error("Invalid response from server");
            }
        } catch (err) {
            console.error("Creation error:", err);
            setError(err.message || "Failed to create listing. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="create-listing-page">
            <BackButton onClick={goBack} />

            <h1 className="page-title">{t("CREATE_LISTING_TITLE")}</h1>

            {error && <div className="error-box">⚠️ {error}</div>}

            <form className="listing-form" onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <label>{t("CROP_NAME")} *</label>
                        <select
                            value={form.crop_name}
                            onChange={e => updateField("crop_name", e.target.value)}
                        >
                            <option value="">-- {t('SELECT_CROP') || 'Select Crop'} --</option>
                            <option value="Wheat">{t('Wheat')}</option>
                            <option value="Rice">{t('Rice')}</option>
                            <option value="Paddy">{t('Paddy')}</option>
                            <option value="Maize">{t('Maize')}</option>
                            <option value="Soybean">{t('Soybean')}</option>
                            <option value="Chana">{t('Chana')}</option>
                            <option value="Jowar">{t('Jowar')}</option>
                            <option value="Bajra">{t('Bajra')}</option>
                            <option value="Other">{t('Other')}</option>
                        </select>

                        <label>{t("CATEGORY")}</label>
                        <select value={form.category} onChange={e => updateField("category", e.target.value)}>
                            <option value="Grains">{t("CATEGORY_GRAINS") || "Grains"}</option>
                            <option value="Pulses">{t("CATEGORY_PULSES") || "Pulses"}</option>
                            <option value="Oilseeds">{t("CATEGORY_OILSEEDS") || "Oilseeds"}</option>
                            <option value="Vegetables">{t("CATEGORY_VEGETABLES") || "Vegetables"}</option>
                        </select>

                        <label>{t("VARIETY")}</label>
                        <input
                            placeholder={t("VARIETY_PLACEHOLDER") || "e.g. Fine Grain / Hybrid"}
                            value={form.variety}
                            onChange={e => updateField("variety", e.target.value)}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <label>{t("EXPECTED_PRICE")} *</label>
                        <input
                            type="number"
                            placeholder="Price per unit"
                            value={form.expected_price}
                            onChange={e => updateField("expected_price", e.target.value)}
                        />

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label>{t("QUANTITY")} *</label>
                                <input
                                    type="number"
                                    value={form.quantity}
                                    onChange={e => updateField("quantity", e.target.value)}
                                />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label>{t("UNIT")}</label>
                                <select value={form.unit} onChange={e => updateField("unit", e.target.value)}>
                                    <option value="kg">{t('kg')}</option>
                                    <option value="quintal">{t('quintal')}</option>
                                    <option value="ton">{t('ton') || 'ton'}</option>
                                </select>
                            </div>
                        </div>

                        <label>{t("MOISTURE_CONTENT")}</label>
                        <input
                            type="number"
                            placeholder="e.g. 12"
                            value={form.moisture_percentage}
                            onChange={e => updateField("moisture_percentage", e.target.value)}
                        />
                    </div>
                </div>

                <label>{t("DESCRIPTION_OPTIONAL")}</label>
                <textarea
                    placeholder={t("DESCRIPTION_PLACEHOLDER")}
                    value={form.description}
                    onChange={e => updateField("description", e.target.value)}
                />

                <h3>🌍 {t("HARVEST_LOCATION")}</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>

                    {/* State Selection */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <label>{t("STATE")} *</label>
                        <select
                            value={form.location.state}
                            onChange={e => {
                                updateLocation("state", e.target.value);
                                updateLocation("district", ""); // Reset district on state change
                            }}
                        >
                            <option value="">{t("SELECT_STATE") || "Select State"}</option>
                            {Object.keys(districtMap).map(state => (
                                <option key={state} value={state}>{t(state)}</option>
                            ))}
                        </select>

                        <label>{t("PINCODE")}</label>
                        <input value={form.location.pincode} onChange={e => updateLocation("pincode", e.target.value)} />
                    </div>

                    {/* District Selection */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <label>{t("DISTRICT")} *</label>
                        <select
                            value={form.location.district}
                            onChange={e => updateLocation("district", e.target.value)}
                            disabled={!form.location.state}
                        >
                            <option value="">{t("SELECT_DISTRICT") || "Select District"}</option>
                            {form.location.state && districtMap[form.location.state]?.map(dist => (
                                <option key={dist} value={dist}>{t(dist)}</option>
                            ))}
                        </select>

                        <label>{t("VILLAGE")}</label>
                        <input value={form.location.village} onChange={e => updateLocation("village", e.target.value)} />
                    </div>
                </div>

                <button type="submit" disabled={loading} className="submit-btn">
                    {loading ? t("SAVING_LISTING") : t("CREATE_LISTING_BTN")}
                </button>
            </form>
        </div>
    );
}
