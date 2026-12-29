import React, { useState } from 'react';
import Listings from './pages/Listings';
import ListingDetails from './pages/ListingDetails';
import CreateListing from './pages/CreateListing';
import MarketPrices from './pages/MarketPrices';
import Chat from './pages/Chat';
import KnowledgeHub from './pages/KnowledgeHub';
import Login from './pages/Login';
import NavigationHeader from './components/NavigationHeader';
import Footer from './components/Footer';
import GuideChatWidget from './components/GuideChatWidget';
import { useAuth } from './context/AuthContext';
import { useLanguage } from './i18n/LanguageContext';
import './styles/header.css';
import './styles/footer.css';

function App() {
  const [activePage, setActivePage] = useState("listings");
  const [selectedListingId, setSelectedListingId] = useState(null);
  const [selectedListingData, setSelectedListingData] = useState(null);
  const [newlyCreatedListings, setNewlyCreatedListings] = useState([]);
  const [refreshListingsKey, setRefreshListingsKey] = useState(0);
  const [chatListingContext, setChatListingContext] = useState(null);
  const { user, logout, switchRole, isAuthenticated, loading } = useAuth();
  const { t } = useLanguage();

  const handleViewDetails = (listingId) => {
    setSelectedListingId(listingId);
    const newListing = newlyCreatedListings.find(l => (l.id || l._id) === listingId);
    setSelectedListingData(newListing || null);
    setActivePage("details");
  };

  const handleStartChat = (context) => {
    setChatListingContext(context);
    setActivePage("chat");
  };

  const handleCreateComplete = (newListingId, newListingData) => {
    setRefreshListingsKey(prev => prev + 1);
    setSelectedListingId(newListingId);
    setSelectedListingData(newListingData);
    setNewlyCreatedListings(prev => [newListingData, ...prev]);
    setActivePage("details");
  };

  const renderPage = () => {
    switch (activePage) {
      case "listings":
        return (
          <Listings
            onViewDetails={handleViewDetails}
            onCreateListing={() => setActivePage("create")}
            refreshSignal={refreshListingsKey}
            newListings={newlyCreatedListings}
          />
        );
      case "details":
        return (
          <ListingDetails
            listingId={selectedListingId}
            listingData={selectedListingData}
            goBack={() => setActivePage("listings")}
            startChat={handleStartChat}
          />
        );
      case "create":
        return (
          <CreateListing
            onCreated={handleCreateComplete}
            goBack={() => setActivePage("listings")}
          />
        );
      case "market":
        return <MarketPrices />;
      case "chat":
        return <Chat listingContext={chatListingContext} />;
      case "knowledge":
        return <KnowledgeHub />;
      default:
        return (
          <Listings
            onViewDetails={handleViewDetails}
            onCreateListing={() => setActivePage("create")}
            refreshSignal={refreshListingsKey}
          />
        );
    }
  };

  if (loading) {
    return (
      <div className="app-loading-screen">
        <div className="ui-spinner" />
        <span>{t('LOADING_TAG') || 'Loading Cultiv8...'}</span>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <>
        <Login />
        <GuideChatWidget activePage="login" />
      </>
    );
  }

  return (
    <div className="app-wrapper">
      <NavigationHeader
        userRole={user?.type.toUpperCase()}
        activePage={activePage}
        onLogout={logout}
        onToggleRole={switchRole}
        onNavigate={setActivePage}
        onAddListing={() => setActivePage("create")}
      />

      <main className="main-content">
        {renderPage()}
      </main>

      <Footer />

      <GuideChatWidget
        activePage={activePage}
        userRole={user?.type.toUpperCase()}
        onNavigate={setActivePage}
        onToggleRole={switchRole}
      />
    </div>
  );
}

export default App;
