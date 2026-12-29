import React, { useState, useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import ListingCard from '../components/ListingCard';
import Filters from '../components/Filters';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorState from '../components/ErrorState';
import { getListings } from '../services/api';
import { useAuth } from '../context/AuthContext';
import '../styles/listings.css';

/**
 * Listings Page
 * 
 * Displays a grid of produce listings fetched from the backend API.
 * Handles loading and error states for a smooth user experience.
 */
const Listings = ({ onViewDetails, onCreateListing, refreshSignal, newListings = [] }) => {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter & Search State
  const [filters, setFilters] = useState({
    category: '',
    crop: '',
    maxPrice: '',
    maxMoisture: 20
  });
  const [searchQuery, setSearchQuery] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);
      const result = await getListings();

      // Safety: Ensure result is an array
      const apiListings = Array.isArray(result) ? result : [];

      // Merge API data with newly created listings (avoid duplicates by ID)
      const apiIds = new Set(apiListings.map(l => l.id || l._id));
      const uniqueLocalListings = (newListings || []).filter(nl => nl && nl.id && !apiIds.has(nl.id));

      const mergedListings = [...uniqueLocalListings, ...apiListings];

      setListings(mergedListings);
      setError(null);
    } catch (err) {
      console.error("Listings fetch error:", err);
      setError(err.message || t('ERROR_LISTINGS'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [refreshSignal, newListings]);

  // Derived data for filters
  const availableCrops = [...new Set(listings.map(l => l.crop_name))].sort();

  const resetFilters = () => {
    setFilters({
      category: '',
      crop: '',
      maxPrice: '',
      maxMoisture: 20
    });
    setSearchQuery("");
  };

  // Filter & Search Logic (Frontend Only)
  const filteredListings = listings.filter(listing => {
    const matchesCategory = !filters.category || listing.category === filters.category;
    const matchesCrop = !filters.crop || listing.crop_name === filters.crop;
    const matchesPrice = !filters.maxPrice || listing.expected_price <= Number(filters.maxPrice);
    const matchesMoisture = (listing.moisture_percentage || 0) <= Number(filters.maxMoisture);

    const searchLow = searchQuery.toLowerCase();
    const matchesSearch = !searchQuery ||
      listing.crop_name.toLowerCase().includes(searchLow) ||
      (listing.variety && listing.variety.toLowerCase().includes(searchLow)) ||
      (listing.location?.district && listing.location.district.toLowerCase().includes(searchLow));

    return matchesCategory && matchesCrop && matchesPrice && matchesMoisture && matchesSearch;
  });

  return (
    <div className="listings-page">
      <header className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', flexWrap: 'wrap', gap: '20px' }}>
        <div>
          <h2 style={{ margin: 0 }}>{t("AVAILABLE_PRODUCE")}</h2>
          <p style={{ margin: '5px 0 0', opacity: 0.8 }}>{t("LISTINGS_SUBTITLE")}</p>
        </div>
        {/* We use a generic check for farmer role, but usually this is from AuthContext */}
        {user?.type === 'farmer' && (
          <button
            className="primary-btn"
            onClick={onCreateListing}
            style={{
              background: '#2e7d32',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '10px',
              fontSize: '1rem',
              fontWeight: '700',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(46, 125, 50, 0.2)',
              transition: 'all 0.2s'
            }}
          >
            {t("CREATE_NEW_LISTING")}
          </button>
        )}
      </header>

      {/* Main Content Area */}
      {loading ? (
        <LoadingSpinner message={t('LOADING_LISTINGS')} />
      ) : error ? (
        <ErrorState message={error} onRetry={fetchData} />
      ) : (
        <>
          {/* Search Bar Section */}
          <div className="search-container">
            <input
              type="text"
              className="search-bar"
              placeholder={t("SEARCH_PLACEHOLDER")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button className="clear-search" onClick={() => setSearchQuery("")}>✕</button>
            )}
          </div>

          {/* Filters Section */}
          <Filters
            filters={filters}
            setFilters={setFilters}
            availableCrops={availableCrops}
            onReset={resetFilters}
          />

          {/* Listings Grid */}
          <div className="listings-grid">
            {filteredListings.length > 0 ? (
              filteredListings.map((listing) => (
                <ListingCard key={listing.id || listing._id} listing={listing} onViewDetails={onViewDetails} />
              ))
            ) : (
              <p className="no-data" style={{ gridColumn: '1/-1', textAlign: 'center', padding: '40px', color: '#666' }}>
                {t("NO_LISTINGS_MATCH")}
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Listings;
