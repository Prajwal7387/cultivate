import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

const Filters = ({ filters, setFilters, availableCrops, onReset }) => {
    const { t } = useLanguage();

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="filters-panel">
            <div className="filters-grid">
                <div className="filter-group">
                    <label className="filter-label">{t('CATEGORY') || 'Category'}</label>
                    <select
                        name="category"
                        value={filters.category}
                        onChange={handleInputChange}
                        className="filter-select"
                    >
                        <option value="">All Categories</option>
                        <option value="Grains">{t('Grains') || 'Grains'}</option>
                        <option value="Pulses">{t('Pulses') || 'Pulses'}</option>
                        <option value="Oilseeds">{t('Oilseeds') || 'Oilseeds'}</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label className="filter-label">{t('CROP_NAME') || 'Crop'}</label>
                    <select
                        name="crop"
                        value={filters.crop}
                        onChange={handleInputChange}
                        className="filter-select"
                    >
                        <option value="">All Crops</option>
                        {availableCrops.map(crop => (
                            <option key={crop} value={crop}>{t(crop) || crop}</option>
                        ))}
                    </select>
                </div>

                <div className="filter-group">
                    <label className="filter-label">Max Price (₹)</label>
                    <input
                        type="number"
                        name="maxPrice"
                        value={filters.maxPrice}
                        onChange={handleInputChange}
                        placeholder="e.g. 3000"
                        className="filter-input"
                    />
                </div>

                <div className="filter-group">
                    <label className="filter-label">Max Moisture (%)</label>
                    <input
                        type="range"
                        name="maxMoisture"
                        min="0"
                        max="20"
                        value={filters.maxMoisture}
                        onChange={handleInputChange}
                        className="filter-range"
                    />
                    <span className="range-value">{filters.maxMoisture}%</span>
                </div>
            </div>

            <button onClick={onReset} className="reset-btn">
                Reset Filters
            </button>
        </div>
    );
};

export default Filters;
