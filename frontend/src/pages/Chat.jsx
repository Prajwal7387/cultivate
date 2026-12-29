import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { formatNumber } from '../utils/formatters';
import {
  getChatThreads,
  getOrCreateThread,
  getMessages,
  sendMessage,
  respondToOffer
} from '../services/api';
import {
  initiateEscrow,
  markDelivered,
  releaseEscrow,
  getEscrowStatus
} from '../services/escrow';
import '../styles/chat.css';

const ESCROW_STEPS = [
  { key: 'open', label: 'Negotiate' },
  { key: 'funds_held', label: 'Funds Held' },
  { key: 'delivered', label: 'Delivered' },
  { key: 'released', label: 'Released' }
];

const QUICK_REPLIES = {
  BUYER: [
    'Is this batch still available?',
    'Can you share moisture test details?',
    'Can you arrange delivery?'
  ],
  FARMER: [
    'Yes, freshly harvested and available.',
    'Grade A quality, sun-dried and clean.',
    'Yes, delivery can be arranged.'
  ]
};

const Chat = ({ listingContext }) => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const { t, language } = useLanguage();

  const [threads, setThreads] = useState([]);
  const [activeThread, setActiveThread] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [error, setError] = useState(null);
  const [inputMessage, setInputMessage] = useState('');
  const [showOfferComposer, setShowOfferComposer] = useState(false);
  const [offerAmount, setOfferAmount] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [escrow, setEscrow] = useState(null);
  const [escrowLoading, setEscrowLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const messagesEndRef = useRef(null);
  const userRole = (user?.type || 'buyer').toUpperCase();
  const buyerId = user?.id || localStorage.getItem('user_id') || 'byr-501';

  const langMap = {
    en: 'en-IN',
    hi: 'hi-IN',
    mr: 'mr-IN',
    gu: 'gu-IN',
    kn: 'kn-IN'
  };

  const getEscrowId = (e) => e?.escrowId || e?.escrow_id;
  const getEscrowState = (e) => (e?.status || '').toLowerCase();

  const activeListingId = activeThread?.listing_id || listingContext?.id || 'lst-001';
  const activeCropName = activeThread?.listing_title || listingContext?.crop_name || 'Premium Wheat';
  const activeUnit = activeThread?.listing_unit || listingContext?.unit || 'quintal';
  const activeQuantity = activeThread?.listing_quantity || listingContext?.quantity || 500;
  const activeListedPrice = activeThread?.listing_price || listingContext?.expected_price || 2400;
  const activeDealUnitPrice = activeThread?.agreed_price || activeListedPrice;

  const loadThreadDetails = useCallback(async (threadObj) => {
    if (!threadObj) return;
    const tid = threadObj.id || threadObj._id;
    try {
      setMessagesLoading(true);
      setActiveThread({ ...threadObj, id: tid });
      const [msgs, escrowRes] = await Promise.all([
        getMessages(tid),
        getEscrowStatus(threadObj.listing_id).catch(() => ({ success: false, data: null }))
      ]);
      setMessages(Array.isArray(msgs) ? msgs : []);
      setEscrow(escrowRes?.success ? escrowRes.data : null);
      setError(null);
    } catch (err) {
      console.error('Failed to load thread messages:', err);
      setError(err.message || t('UNABLE_LOAD_CHAT') || 'Unable to load conversation.');
    } finally {
      setMessagesLoading(false);
    }
  }, [t]);

  useEffect(() => {
    let cancelled = false;

    const bootstrapChat = async () => {
      try {
        setLoading(true);
        setError(null);

        const listingId = listingContext?.id || 'lst-001';
        const farmerId = listingContext?.farmer_id || 'frm-101';

        const currentThread = await getOrCreateThread(listingId, farmerId, buyerId, {
          crop_name: listingContext?.crop_name,
          expected_price: listingContext?.expected_price,
          quantity: listingContext?.quantity,
          unit: listingContext?.unit
        });

        const allThreads = await getChatThreads().catch(() => [currentThread]);
        if (cancelled) return;

        const normalizedThreads = Array.isArray(allThreads) && allThreads.length > 0
          ? allThreads
          : [currentThread];

        // Ensure currentThread is present
        const currentId = currentThread.id || currentThread._id;
        if (!normalizedThreads.some(th => (th.id || th._id) === currentId)) {
          normalizedThreads.unshift(currentThread);
        }

        setThreads(normalizedThreads);
        await loadThreadDetails(currentThread);
      } catch (err) {
        if (!cancelled) {
          console.error('Chat bootstrap error:', err);
          setError(err.message || 'Unable to connect to the chat server.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    bootstrapChat();
    return () => { cancelled = true; };
  }, [listingContext?.id, listingContext?.farmer_id, buyerId]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const refreshThreadsList = async (latestMsg) => {
    if (!activeThread || !latestMsg) return;
    setThreads(prev => prev.map(th => {
      const tid = th.id || th._id;
      if (tid === activeThread.id) {
        return { ...th, last_message: latestMsg, last_message_at: latestMsg.timestamp };
      }
      return th;
    }));
  };

  const handleSendText = async (textToSend) => {
    const cleanText = (textToSend ?? inputMessage).trim();
    if (!cleanText || !activeThread || isSending) return;

    try {
      setIsSending(true);
      const savedMsg = await sendMessage({
        thread_id: activeThread.id,
        sender_role: userRole,
        message_type: 'TEXT',
        content: cleanText
      });
      setMessages(prev => [...prev, savedMsg]);
      setInputMessage('');
      refreshThreadsList(savedMsg);
    } catch (err) {
      showToast(err.message || 'Failed to send message', 'error');
    } finally {
      setIsSending(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleSendText();
  };

  const handleSubmitOffer = async () => {
    const numericPrice = Number(offerAmount);
    if (!activeThread || isSending || !numericPrice || numericPrice <= 0) {
      showToast('Enter a valid offer price greater than ₹0', 'warning');
      return;
    }

    try {
      setIsSending(true);
      const savedMsg = await sendMessage({
        thread_id: activeThread.id,
        sender_role: userRole,
        message_type: 'OFFER',
        content: `Offer: ₹${formatNumber(numericPrice, language)} per ${t(activeUnit) || activeUnit}`,
        offered_price: numericPrice
      });
      setMessages(prev => [...prev, savedMsg]);
      setOfferAmount('');
      setShowOfferComposer(false);
      refreshThreadsList(savedMsg);
      showToast('Price offer sent!', 'success');
    } catch (err) {
      showToast(err.message || 'Failed to send offer', 'error');
    } finally {
      setIsSending(false);
    }
  };

  const handleRespondOffer = async (messageId, action) => {
    try {
      const result = await respondToOffer(messageId, action);
      setMessages(prev => prev.map(m =>
        (m.id || m._id) === messageId ? { ...m, offer_status: action } : m
      ));
      if (result.thread) {
        const updatedThread = { ...result.thread, id: result.thread.id || result.thread._id };
        setActiveThread(updatedThread);
        setThreads(prev => prev.map(th =>
          (th.id || th._id) === updatedThread.id ? { ...th, ...updatedThread } : th
        ));
      }
      showToast(
        action === 'ACCEPTED' ? 'Offer accepted! Deal closed.' : 'Offer declined.',
        action === 'ACCEPTED' ? 'success' : 'info'
      );
    } catch (err) {
      showToast(err.message || 'Could not update offer', 'error');
    }
  };

  const handleInitiateEscrow = async () => {
    try {
      setEscrowLoading(true);
      const farmerId = activeThread?.farmer_id || listingContext?.farmer_id || 'frm-101';
      const amount = Math.round(Number(activeDealUnitPrice) * (Number(activeQuantity) > 0 ? 1 : 1));
      const result = await initiateEscrow(activeListingId, farmerId, buyerId, amount);
      if (result.success) {
        setEscrow(result.data);
        showToast(`Escrow funded! ID: ${getEscrowId(result.data)}`, 'success');
      }
    } catch (err) {
      showToast(err.response?.data?.error || 'Failed to initiate escrow.', 'error');
    } finally {
      setEscrowLoading(false);
    }
  };

  const handleMarkDelivered = async () => {
    const eid = getEscrowId(escrow);
    if (!eid) return;
    try {
      setEscrowLoading(true);
      const result = await markDelivered(eid);
      if (result.success) {
        setEscrow(result.data);
        showToast('Marked as delivered! Waiting for buyer confirmation.', 'success');
      }
    } catch (err) {
      showToast(err.response?.data?.error || 'Failed to update delivery status.', 'error');
    } finally {
      setEscrowLoading(false);
    }
  };

  const handleReleaseEscrow = async () => {
    const eid = getEscrowId(escrow);
    if (!eid) return;
    try {
      setEscrowLoading(true);
      const result = await releaseEscrow(eid);
      if (result.success) {
        setEscrow(result.data);
        showToast('Funds released to farmer! Transaction complete.', 'success');
      }
    } catch (err) {
      showToast(err.response?.data?.error || 'Failed to release funds.', 'error');
    } finally {
      setEscrowLoading(false);
    }
  };

  const toggleListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      showToast(t('VOICE_NOT_SUPPORTED') || 'Voice input is not supported in this browser.', 'warning');
      return;
    }

    if (isListening && recognition) {
      recognition.stop();
      setIsListening(false);
      return;
    }

    const rec = new SpeechRecognition();
    rec.lang = langMap[language] || 'en-IN';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onstart = () => setIsListening(true);
    rec.onend = () => setIsListening(false);
    rec.onerror = () => {
      setIsListening(false);
      showToast('Voice recognition stopped.', 'warning');
    };
    rec.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript || '';
      if (transcript) setInputMessage(prev => (prev ? `${prev} ${transcript}` : transcript));
    };
    setRecognition(rec);
    rec.start();
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return '';
    return new Date(timestamp).toLocaleTimeString(
      language === 'en' ? 'en-IN' : `${language}-IN`,
      { hour: '2-digit', minute: '2-digit' }
    );
  };

  const escrowState = getEscrowState(escrow);
  const currentStepIndex =
    escrowState === 'released' ? 3 :
    escrowState === 'delivered' ? 2 :
    escrowState === 'funds_held' ? 1 : 0;

  if (loading) {
    return (
      <div className="chat-shell chat-loading-box">
        <div className="ui-spinner" />
        <p>{t('LOADING') || 'Loading negotiation room...'}</p>
      </div>
    );
  }

  if (error && !activeThread) {
    return (
      <div className="chat-shell chat-error-box">
        <span className="error-icon-lg">⚠️</span>
        <h3>Unable to open chat</h3>
        <p>{error}</p>
        <button className="btn-primary" onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className={`chat-shell ${sidebarOpen ? 'sidebar-open' : ''}`}>
      {/* Left Sidebar: Active Threads */}
      <aside className="chat-sidebar">
        <div className="sidebar-header">
          <div>
            <h3>Negotiations</h3>
            <span className="thread-count">{threads.length} active</span>
          </div>
          <button
            className="sidebar-close-btn"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close conversations"
          >
            ×
          </button>
        </div>

        <div className="thread-list">
          {threads.map(th => {
            const tid = th.id || th._id;
            const isSelected = tid === activeThread?.id;
            const lastText = th.last_message?.message_type === 'OFFER'
              ? `Offer: ₹${formatNumber(th.last_message.offered_price, language)}`
              : th.last_message?.content || 'Tap to start negotiating';

            return (
              <button
                key={tid}
                className={`thread-card ${isSelected ? 'active' : ''}`}
                onClick={() => {
                  loadThreadDetails(th);
                  setSidebarOpen(false);
                }}
              >
                <div className="thread-avatar">🌾</div>
                <div className="thread-meta">
                  <div className="thread-row">
                    <span className="thread-name">{t(th.listing_title) || th.listing_title || 'Produce Deal'}</span>
                    <span className={`thread-pill ${th.status === 'DEAL_CLOSED' ? 'closed' : 'open'}`}>
                      {th.status === 'DEAL_CLOSED' ? 'Closed' : 'Open'}
                    </span>
                  </div>
                  <div className="thread-sub">
                    ₹{formatNumber(th.agreed_price || th.listing_price || 0, language)}/{t(th.listing_unit || 'quintal')}
                  </div>
                  <div className="thread-preview">{lastText}</div>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Main Deal Room */}
      <section className="chat-main">
        {/* Header */}
        <header className="chat-header">
          <div className="chat-header-top">
            <button
              className="mobile-threads-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open conversations"
            >
              ☰
            </button>
            <div className="chat-title-block">
              <h2>{t(activeCropName) || activeCropName}</h2>
              <div className="chat-context-pills">
                <span className="context-chip">
                  ₹{formatNumber(activeListedPrice, language)}/{t(activeUnit)}
                </span>
                <span className="context-chip">
                  {formatNumber(activeQuantity, language)} {t(activeUnit)}
                </span>
                {activeThread?.agreed_price && (
                  <span className="context-chip agreed">
                    Agreed: ₹{formatNumber(activeThread.agreed_price, language)}/{t(activeUnit)}
                  </span>
                )}
              </div>
            </div>
            <div className={`chat-status-pill ${activeThread?.status === 'DEAL_CLOSED' ? 'closed' : 'open'}`}>
              {activeThread?.status === 'DEAL_CLOSED' ? `✓ ${t('DEAL_CLOSED') || 'Deal Closed'}` : `● ${t('NEGOTIATION_OPEN') || 'Open'}`}
            </div>
          </div>

          {/* 4-Step Escrow Progress Bar */}
          <div className="escrow-stepper-bar">
            <div className="stepper-track">
              {ESCROW_STEPS.map((step, idx) => (
                <div
                  key={step.key}
                  className={`stepper-node ${idx < currentStepIndex ? 'done' : idx === currentStepIndex ? 'current' : ''}`}
                >
                  <span className="node-dot">{idx < currentStepIndex ? '✓' : idx + 1}</span>
                  <span className="node-label">{step.label}</span>
                </div>
              ))}
            </div>

            <div className="escrow-cta-area">
              {!escrow && userRole === 'BUYER' && (
                <button
                  className="escrow-action-btn"
                  onClick={handleInitiateEscrow}
                  disabled={escrowLoading}
                >
                  {escrowLoading ? 'Processing...' : `🛡️ Fund Escrow ₹${formatNumber(activeDealUnitPrice, language)}`}
                </button>
              )}
              {!escrow && userRole === 'FARMER' && (
                <span className="escrow-hint">Escrow protection ready</span>
              )}
              {escrow && escrowState === 'funds_held' && userRole === 'FARMER' && (
                <button
                  className="escrow-action-btn delivery"
                  onClick={handleMarkDelivered}
                  disabled={escrowLoading}
                >
                  {escrowLoading ? 'Updating...' : '🚚 Mark Delivered'}
                </button>
              )}
              {escrow && escrowState === 'funds_held' && userRole === 'BUYER' && (
                <span className="escrow-pill held">🔒 Held • {getEscrowId(escrow)}</span>
              )}
              {escrow && escrowState === 'delivered' && userRole === 'BUYER' && (
                <button
                  className="escrow-action-btn release"
                  onClick={handleReleaseEscrow}
                  disabled={escrowLoading}
                >
                  {escrowLoading ? 'Releasing...' : '💸 Release Funds'}
                </button>
              )}
              {escrow && escrowState === 'delivered' && userRole === 'FARMER' && (
                <span className="escrow-pill delivered">⏳ Awaiting Confirmation</span>
              )}
              {escrow && escrowState === 'released' && (
                <span className="escrow-pill released">✅ Paid • {getEscrowId(escrow)}</span>
              )}
            </div>
          </div>
        </header>

        {/* Messages Feed */}
        <div className="messages-container">
          {messagesLoading ? (
            <div className="chat-inline-loading">Loading messages...</div>
          ) : messages.length === 0 ? (
            <div className="chat-empty-state">
              <div className="empty-icon">💬</div>
              <h4>Start the negotiation</h4>
              <p>Send a message or propose a price offer for {activeCropName}.</p>
            </div>
          ) : (
            messages.map((message) => {
              const msgId = message.id || message._id;
              const isMine = message.sender_role === userRole;
              const isOffer = message.message_type === 'OFFER';
              const offerStatus = message.offer_status || 'PENDING';

              return (
                <div
                  key={msgId || message.timestamp}
                  className={`message-wrapper ${isMine ? 'mine' : 'theirs'}`}
                >
                  <div className="sender-label">
                    {message.sender_role === 'FARMER' ? `👨‍🌾 ${t('FARMER') || 'Farmer'}` : `🛒 ${t('BUYER') || 'Buyer'}`}
                    <span className="message-time">{formatTime(message.timestamp)}</span>
                  </div>

                  {!isOffer ? (
                    <div className="message-bubble text-message">
                      <p>{message.content}</p>
                    </div>
                  ) : (
                    <div className={`message-bubble offer-message offer-${offerStatus.toLowerCase()}`}>
                      <div className="offer-top-row">
                        <span className="offer-badge">💰 {t('PRICE_OFFER') || 'Price Offer'}</span>
                        <span className={`offer-state-tag ${offerStatus.toLowerCase()}`}>
                          {offerStatus}
                        </span>
                      </div>
                      <p className="offer-desc">{message.content}</p>
                      <div className="offer-price-box">
                        <span>{t('OFFER_LABEL') || 'Offered'}</span>
                        <strong>₹{formatNumber(message.offered_price, language)} / {t(activeUnit)}</strong>
                      </div>
                      {!isMine && offerStatus === 'PENDING' && activeThread?.status !== 'DEAL_CLOSED' && (
                        <div className="offer-actions">
                          <button
                            className="offer-accept-btn"
                            onClick={() => handleRespondOffer(msgId, 'ACCEPTED')}
                          >
                            ✓ Accept Offer
                          </button>
                          <button
                            className="offer-reject-btn"
                            onClick={() => handleRespondOffer(msgId, 'REJECTED')}
                          >
                            ✕ Decline
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Reply Suggestions */}
        <div className="quick-replies-row">
          {(QUICK_REPLIES[userRole] || QUICK_REPLIES.BUYER).map((chip) => (
            <button
              key={chip}
              type="button"
              className="quick-reply-chip"
              onClick={() => handleSendText(chip)}
              disabled={isSending}
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Separate Offer Drawer */}
        {showOfferComposer && (
          <div className="offer-composer-drawer">
            <span className="offer-drawer-label">Propose price per {t(activeUnit)}:</span>
            <div className="offer-drawer-input-wrap">
              <span>₹</span>
              <input
                type="number"
                min="1"
                placeholder={String(activeListedPrice)}
                value={offerAmount}
                onChange={(e) => setOfferAmount(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmitOffer()}
                autoFocus
              />
            </div>
            <button
              type="button"
              className="btn-primary btn-sm"
              onClick={handleSubmitOffer}
              disabled={!offerAmount || isSending}
            >
              {t('SEND_OFFER') || 'Send Offer'}
            </button>
            <button
              type="button"
              className="cancel-offer-btn"
              onClick={() => setShowOfferComposer(false)}
              aria-label="Cancel offer"
            >
              ×
            </button>
          </div>
        )}

        {/* Message Input Bar */}
        <div className="chat-input-area">
          <button
            type="button"
            onClick={() => {
              setShowOfferComposer(prev => !prev);
              if (!showOfferComposer && !offerAmount) {
                setOfferAmount(String(activeListedPrice));
              }
            }}
            className={`composer-icon-btn offer-toggle ${showOfferComposer ? 'active' : ''}`}
            title="Make a price offer"
          >
            ₹
          </button>

          <form onSubmit={handleFormSubmit} className="input-form">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={t('TYPE_MESSAGE') || 'Type a message...'}
              className="chat-input"
            />
            <button
              type="button"
              onClick={toggleListening}
              className={`mic-button ${isListening ? 'listening' : ''}`}
              title={isListening ? 'Stop listening' : 'Voice input'}
            >
              {isListening ? '■' : '🎤'}
            </button>
            <button
              type="submit"
              className="send-btn"
              disabled={!inputMessage.trim() || isSending}
              title="Send message"
            >
              {isSending ? '…' : '➤'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Chat;
