import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  GUIDE_TOPICS,
  UI_STRINGS,
  SPEECH_LOCALES,
  matchGuideTopic
} from '../data/guideKnowledge';
import '../styles/guideChat.css';

/**
 * GuideChatWidget — "Cultiv8 Saathi"
 *
 * Floating, low-literacy-friendly guidance assistant with:
 * - Big icon-based tap buttons (no typing needed)
 * - Short plain-language step-by-step instructions
 * - 5 Indian languages switcher (EN, HI, MR, GU, KN)
 * - Voice input (mic 🎤) & Read Aloud (speaker 🔊)
 * - One-tap navigation buttons to open the right screen directly
 */
const GuideChatWidget = ({ activePage = 'listings', userRole = 'FARMER', onNavigate, onToggleRole }) => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState(null);
  const [showTopics, setShowTopics] = useState(true);

  const endRef = useRef(null);
  const lang = UI_STRINGS[language] ? language : 'en';
  const ui = UI_STRINGS[lang];

  // Stop speech when closing or unmounting
  useEffect(() => {
    return () => {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    };
  }, []);

  useEffect(() => {
    if (!isOpen && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setSpeakingMsgId(null);
    }
  }, [isOpen]);

  // Seed/refresh welcome message when opened first time or language changes while empty
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const tip = ui.pageTips?.[activePage];
      setMessages([
        {
          id: 'welcome',
          sender: 'bot',
          text: ui.welcome,
          subTip: tip || null
        }
      ]);
      setShowTopics(true);
    }
  }, [isOpen, lang]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, showTopics]);

  const speakText = (msgId, textToSpeak) => {
    if (!window.speechSynthesis) return;

    if (speakingMsgId === msgId) {
      window.speechSynthesis.cancel();
      setSpeakingMsgId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const clean = textToSpeak.replace(/[\u{1F300}-\u{1FAFF}]/gu, '');
    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.lang = SPEECH_LOCALES[lang] || 'en-IN';
    utterance.rate = 0.9;
    utterance.onend = () => setSpeakingMsgId(null);
    utterance.onerror = () => setSpeakingMsgId(null);
    setSpeakingMsgId(msgId);
    window.speechSynthesis.speak(utterance);
  };

  const pushTopicReply = (topic, userLabel) => {
    const userMsg = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: userLabel || `${topic.icon} ${topic.label[lang] || topic.label.en}`
    };

    const steps = topic.steps[lang] || topic.steps.en;
    const botMsg = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      topicId: topic.id,
      title: `${topic.icon} ${topic.label[lang] || topic.label.en}`,
      steps,
      text: `${topic.label[lang] || topic.label.en}. ${steps.join(' ')}`,
      action: topic.action && onNavigate
        ? {
            ...topic.action,
            label: topic.actionLabel?.[lang] || topic.actionLabel?.en || 'Open'
          }
        : null
    };

    setMessages(prev => [...prev, userMsg, botMsg]);
    setShowTopics(false);
  };

  const handleUserQuery = (rawText) => {
    const text = (rawText ?? inputText).trim();
    if (!text) return;
    setInputText('');

    const matched = matchGuideTopic(text);
    if (matched) {
      pushTopicReply(matched, text);
      return;
    }

    setMessages(prev => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text },
      { id: `b-${Date.now() + 1}`, sender: 'bot', text: ui.fallback }
    ]);
    setShowTopics(true);
  };

  const handleActionClick = (action) => {
    if (!action || !onNavigate) return;
    if (action.roleNeeded && userRole !== action.roleNeeded && onToggleRole) {
      onToggleRole();
    }
    onNavigate(action.target);
    if (window.innerWidth <= 640) {
      setIsOpen(false);
    }
  };

  const handleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setMessages(prev => [
        ...prev,
        { id: `b-voice-${Date.now()}`, sender: 'bot', text: ui.voiceUnsupported }
      ]);
      setShowTopics(true);
      return;
    }

    const rec = new SpeechRecognition();
    rec.lang = SPEECH_LOCALES[lang] || 'en-IN';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onstart = () => setIsListening(true);
    rec.onend = () => setIsListening(false);
    rec.onerror = () => setIsListening(false);
    rec.onresult = (event) => {
      const spoken = event.results[0]?.[0]?.transcript || '';
      if (spoken) handleUserQuery(spoken);
    };
    rec.start();
  };

  const handleLanguageSwitch = (newLang) => {
    setLanguage(newLang);
    const nextUi = UI_STRINGS[newLang] || UI_STRINGS.en;
    const tip = nextUi.pageTips?.[activePage];
    setMessages([
      {
        id: `welcome-${newLang}`,
        sender: 'bot',
        text: nextUi.welcome,
        subTip: tip || null
      }
    ]);
    setShowTopics(true);
  };

  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

  return (
    <>
      {/* Floating Help Button */}
      {!isOpen && (
        <button
          className="guide-fab"
          onClick={() => setIsOpen(true)}
          aria-label="Open Cultiv8 Help Assistant"
        >
          <span className="guide-fab-pulse" />
          <span className="guide-fab-icon">🙋‍♂️</span>
          <span className="guide-fab-label">{ui.fabLabel}</span>
        </button>
      )}

      {/* Guided Helper Panel */}
      {isOpen && (
        <div className="guide-panel" role="dialog" aria-label={ui.botName}>
          {/* Header */}
          <div className="guide-header">
            <div className="guide-brand">
              <div className="guide-avatar">🤝</div>
              <div>
                <h3>{ui.botName}</h3>
                <span>{ui.botSubtitle}</span>
              </div>
            </div>
            <button
              className="guide-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Close helper"
            >
              ×
            </button>
          </div>

          {/* 5-Language Instant Switch Bar */}
          <div className="guide-lang-bar" aria-label="Choose helper language">
            {[
              { code: 'en', label: 'EN' },
              { code: 'hi', label: 'हिंदी' },
              { code: 'mr', label: 'मराठी' },
              { code: 'gu', label: 'ગુજ' },
              { code: 'kn', label: 'ಕನ್ನಡ' }
            ].map(item => (
              <button
                key={item.code}
                className={`guide-lang-btn ${lang === item.code ? 'active' : ''}`}
                onClick={() => handleLanguageSwitch(item.code)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Messages & Big Topic Buttons */}
          <div className="guide-body">
            {messages.map(msg => (
              <div key={msg.id} className={`guide-msg ${msg.sender}`}>
                {msg.sender === 'bot' ? (
                  <div className="guide-bubble bot">
                    {msg.title && <h4 className="guide-msg-title">{msg.title}</h4>}

                    {msg.steps ? (
                      <ul className="guide-steps-list">
                        {msg.steps.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>{msg.text}</p>
                    )}

                    {msg.subTip && (
                      <div className="guide-context-tip">
                        <span>📍</span> {msg.subTip}
                      </div>
                    )}

                    <div className="guide-bubble-actions">
                      {canSpeak && (
                        <button
                          type="button"
                          className={`guide-speak-btn ${speakingMsgId === msg.id ? 'speaking' : ''}`}
                          onClick={() => speakText(msg.id, msg.subTip ? `${msg.text} ${msg.subTip}` : msg.text)}
                        >
                          {speakingMsgId === msg.id ? `⏹ ${ui.stop}` : `🔊 ${ui.listen}`}
                        </button>
                      )}

                      {msg.action && (
                        <button
                          type="button"
                          className="guide-go-btn"
                          onClick={() => handleActionClick(msg.action)}
                        >
                          {msg.action.label} →
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="guide-bubble user">{msg.text}</div>
                )}
              </div>
            ))}

            {/* Big Visual Topic Cards */}
            {showTopics ? (
              <div className="guide-topics-wrap">
                <p className="guide-topics-title">{ui.topicsTitle}</p>
                <div className="guide-topics-grid">
                  {GUIDE_TOPICS.map(topic => (
                    <button
                      key={topic.id}
                      type="button"
                      className="guide-topic-btn"
                      onClick={() => pushTopicReply(topic)}
                    >
                      <span className="guide-topic-icon">{topic.icon}</span>
                      <span className="guide-topic-text">{topic.label[lang] || topic.label.en}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <button
                type="button"
                className="guide-more-topics-btn"
                onClick={() => setShowTopics(true)}
              >
                ☰ {ui.moreTopics}
              </button>
            )}
            <div ref={endRef} />
          </div>

          {/* Composer with Big Mic Button */}
          <form
            className="guide-input-bar"
            onSubmit={(e) => {
              e.preventDefault();
              handleUserQuery();
            }}
          >
            <button
              type="button"
              className={`guide-mic-btn ${isListening ? 'listening' : ''}`}
              onClick={handleVoiceInput}
              title="Speak your question"
              aria-label="Speak your question"
            >
              {isListening ? '■' : '🎤'}
            </button>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={ui.speakPlaceholder}
              className="guide-text-input"
            />
            <button
              type="submit"
              className="guide-send-btn"
              disabled={!inputText.trim()}
              aria-label="Send question"
            >
              ➤
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default GuideChatWidget;
