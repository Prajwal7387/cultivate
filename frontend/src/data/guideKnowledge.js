/**
 * Cultiv8 Saathi — Plain-Language Guided Help Knowledge Base
 *
 * Supports 5 languages: English (en), Hindi (hi), Marathi (mr), Gujarati (gu), Kannada (kn).
 * Written in short, friendly sentences with simple step-by-step instructions
 * designed for first-time and low-literacy users.
 */

export const SPEECH_LOCALES = {
  en: 'en-IN',
  hi: 'hi-IN',
  mr: 'mr-IN',
  gu: 'gu-IN',
  kn: 'kn-IN'
};

export const UI_STRINGS = {
  en: {
    botName: 'Cultiv8 Saathi',
    botSubtitle: 'Your friendly app helper',
    fabLabel: 'Help',
    welcome: 'Namaste! Tap any button below or press the mic 🎤 to ask me how to use Cultiv8.',
    pageTips: {
      login: 'Need help entering? Tap "Farmer Demo" or "Buyer Demo" to try the app easily.',
      listings: 'You are on the Market Listings page. Tap any crop card to see full details or price.',
      details: 'Here you can see crop price and quality. Tap "Buy Now" to pay safely or "Negotiate" to bargain.',
      create: 'Fill in crop name, quantity, price, and village. Then tap the green Save button.',
      market: 'Here you see today’s mandi price and whether prices are going up 📈 or down 📉.',
      chat: 'Here you can talk with the buyer or farmer, send a price offer (₹), and manage safe payment.',
      knowledge: 'Here you can read simple farming tips, storage advice, and government schemes.'
    },
    listen: 'Listen',
    stop: 'Stop',
    speakPlaceholder: 'Type or press mic to ask...',
    topicsTitle: 'Tap what you need help with:',
    moreTopics: 'More Help Topics',
    voiceUnsupported: 'Voice input is not supported in this browser. Please tap a button instead.',
    fallback: 'I did not catch that clearly. Please tap one of these big buttons and I will guide you step by step!'
  },
  hi: {
    botName: 'Cultiv8 साथी',
    botSubtitle: 'आपका आसान ऐप मददगार',
    fabLabel: 'मदद',
    welcome: 'नमस्ते! नीचे किसी भी बटन पर दबाएं या माइक 🎤 दबाकर पूछें। मैं आपको हर कदम बताऊंगा।',
    pageTips: {
      login: 'लॉगिन के लिए "Farmer Demo" या "Buyer Demo" बटन दबाएं।',
      listings: 'यहाँ सभी फसलें दिखती हैं। कीमत देखने के लिए किसी भी कार्ड पर दबाएं।',
      details: 'यहाँ फसल का भाव और क्वालिटी है। सुरक्षित भुगतान के लिए "Buy Now" या मोलभाव के लिए "Negotiate" दबाएं।',
      create: 'फसल का नाम, मात्रा, भाव और गांव लिखें। फिर हरे बटन से सेव करें।',
      market: 'यहाँ आज का मंडी भाव देखें। देखें कि भाव बढ़ रहा है 📈 या घट रहा है 📉।',
      chat: 'यहाँ आप किसान या खरीदार से बात कर सकते हैं और ₹ में भाव दे सकते हैं।',
      knowledge: 'यहाँ खेती, भंडारण और सरकारी योजनाओं की आसान जानकारी मिलेगी।'
    },
    listen: 'सुनें',
    stop: 'रोकें',
    speakPlaceholder: 'लिखें या माइक दबाकर पूछें...',
    topicsTitle: 'आपको किस चीज़ में मदद चाहिए? दबाएं:',
    moreTopics: 'और मदद देखें',
    voiceUnsupported: 'इस ब्राउज़र में आवाज़ नहीं चलती। कृपया नीचे दिए बटन दबाएं।',
    fallback: 'मैं समझ नहीं पाया। कृपया नीचे दिए किसी बड़े बटन पर दबाएं — मैं आसान भाषा में बताऊंगा!'
  },
  mr: {
    botName: 'Cultiv8 साथी',
    botSubtitle: 'तुमचा सोपा अ‍ॅप मदतनीस',
    fabLabel: 'मदत',
    welcome: 'नमस्कार! खालील कोणत्याही बटणावर दाबा किंवा माइक 🎤 दाबून विचारा.',
    pageTips: {
      login: 'अ‍ॅप वापरण्यासाठी "Farmer Demo" किंवा "Buyer Demo" बटण दाबा.',
      listings: 'इथे सर्व पिके दिसतात. माहिती पाहण्यासाठी कोणत्याही कार्डवर दाबा.',
      details: 'इथे भाव आणि गुणवत्ता आहे. सुरक्षित पेमेंटसाठी "Buy Now" किंवा वाटाघाटीसाठी "Negotiate" दाबा.',
      create: 'पिकाचे नाव, प्रमाण, भाव आणि गाव भरा. नंतर सेव्ह बटण दाबा.',
      market: 'इथे आजचा बाजारभाव पहा — भाव वाढतो आहे 📈 की कमी होतो आहे 📉.',
      chat: 'इथे तुम्ही शेतकरी किंवा खरेदीदाराशी बोलू शकता आणि ₹ मध्ये भाव देऊ शकता.',
      knowledge: 'इथे शेती, साठवणूक आणि सरकारी योजनांची सोपी माहिती आहे.'
    },
    listen: 'ऐका',
    stop: 'थांबवा',
    speakPlaceholder: 'लिहा किंवा माइक दाबून विचारा...',
    topicsTitle: 'कशासाठी मदत हवी आहे? दाबा:',
    moreTopics: 'अधिक मदत पहा',
    voiceUnsupported: 'या ब्राउझरमध्ये आवाज सुविधा नाही. कृपया बटणांचा वापर करा.',
    fallback: 'मला स्पष्ट समजले नाही. कृपया खालीलपैकी एक बटण दाबा!'
  },
  gu: {
    botName: 'Cultiv8 સાથી',
    botSubtitle: 'તમારો સરળ એપ મદદગાર',
    fabLabel: 'મદદ',
    welcome: 'નમસ્તે! નીચેના કોઈપણ બટન પર દબાવો અથવા માઈક 🎤 દબાવીને પૂછો.',
    pageTips: {
      login: 'એપ જોવા માટે "Farmer Demo" અથવા "Buyer Demo" બટન દબાવો.',
      listings: 'અહીં બધા પાક દેખાય છે. ભાવ જોવા કોઈપણ કાર્ડ પર દબાવો.',
      details: 'અહીં પાકનો ભાવ અને ગુણવત્તા છે. ખરીદવા "Buy Now" અથવા ભાવતાલ માટે "Negotiate" દબાવો.',
      create: 'પાકનું નામ, જથ્થો, ભાવ અને ગામ ભરો. પછી લીલું બટન દબાવો.',
      market: 'અહીં આજનો મંડી ભાવ જુઓ — વધી રહ્યો છે 📈 કે ઘટી રહ્યો છે 📉.',
      chat: 'અહીં તમે ખેડૂત કે ખરીદદાર સાથે વાત કરીને ₹ માં ભાવ આપી શકો છો.',
      knowledge: 'અહીં ખેતી, સંગ્રહ અને સરકારી યોજનાઓની સરળ માહિતી મળશે.'
    },
    listen: 'સાંભળો',
    stop: 'રોકો',
    speakPlaceholder: 'લખો અથવા માઈક દબાવીને પૂછો...',
    topicsTitle: 'તમને શેમાં મદદ જોઈએ છે? દબાવો:',
    moreTopics: 'વધુ મદદ જુઓ',
    voiceUnsupported: 'આ બ્રાઉઝરમાં વોઈસ ચાલતું નથી. કૃપા કરીને બટન દબાવો.',
    fallback: 'મને સમજાયું નહીં. કૃપા કરીને નીચેનું કોઈ બટન દબાવો!'
  },
  kn: {
    botName: 'Cultiv8 ಸಾಥಿ',
    botSubtitle: 'ನಿಮ್ಮ ಸುಲಭ ಆಪ್ ಸಹಾಯಕ',
    fabLabel: 'ಸಹಾಯ',
    welcome: 'ನಮಸ್ಕಾರ! ಕೆಳಗಿನ ಯಾವುದಾದರೂ ಬಟನ್ ಒತ್ತಿ ಅಥವಾ ಮೈಕ್ 🎤 ಒತ್ತಿ ಕೇಳಿ.',
    pageTips: {
      login: 'ಆಪ್ ನೋಡಲು "Farmer Demo" ಅಥವಾ "Buyer Demo" ಬಟನ್ ಒತ್ತಿ.',
      listings: 'ಇಲ್ಲಿ ಎಲ್ಲಾ ಬೆಳೆಗಳು ಕಾಣುತ್ತವೆ. ಬೆಲೆ ನೋಡಲು ಯಾವುದೇ ಕಾರ್ಡ್ ಒತ್ತಿ.',
      details: 'ಇಲ್ಲಿ ಬೆಲೆ ಮತ್ತು ಗುಣಮಟ್ಟ ಇದೆ. ಖರೀದಿಗೆ "Buy Now" ಅಥವಾ ಮಾತುಕತೆಗೆ "Negotiate" ಒತ್ತಿ.',
      create: 'ಬೆಳೆ ಹೆಸರು, ಪ್ರಮಾಣ, ಬೆಲೆ ಮತ್ತು ಊರು ಬರೆಯಿರಿ. ನಂತರ ಸೇವ್ ಬಟನ್ ಒತ್ತಿ.',
      market: 'ಇಲ್ಲಿ ಇಂದಿನ ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ನೋಡಿ — ಏರುತ್ತಿದೆಯೇ 📈 ಅಥವಾ ಇಳಿಯುತ್ತಿದೆಯೇ 📉.',
      chat: 'ಇಲ್ಲಿ ರೈತ ಅಥವಾ ಖರೀದಿದಾರರ ಜೊತೆ ಮಾತನಾಡಿ ₹ ನಲ್ಲಿ ಬೆಲೆ ಹೇಳಬಹುದು.',
      knowledge: 'ಇಲ್ಲಿ ಕೃಷಿ, ಸಂಗ್ರಹಣೆ ಮತ್ತು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಸುಲಭ ಮಾಹಿತಿ ಇದೆ.'
    },
    listen: 'ಕೇಳಿ',
    stop: 'ನಿಲ್ಲಿಸಿ',
    speakPlaceholder: 'ಬರೆಯಿರಿ ಅಥವಾ ಮೈಕ್ ಒತ್ತಿ...',
    topicsTitle: 'ಯಾವ ಸಹಾಯ ಬೇಕು? ಒತ್ತಿ:',
    moreTopics: 'ಹೆಚ್ಚಿನ ಸಹಾಯ ನೋಡಿ',
    voiceUnsupported: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಸೇವೆ ಇಲ್ಲ. ದಯವಿಟ್ಟು ಬಟನ್ ಒತ್ತಿ.',
    fallback: 'ನನಗೆ ಸ್ಪಷ್ಟವಾಗಿ ಅರ್ಥವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗಿನ ಬಟನ್ ಒತ್ತಿ!'
  }
};

export const GUIDE_TOPICS = [
  {
    id: 'sell',
    icon: '🌾',
    keywords: ['sell', 'list', 'post', 'crop', 'upload', 'farmer', 'add', 'bech', 'bechna', 'fasal', 'bikri', 'vikne', 'vechvu', 'mara', 'marata', 'बेच', 'फसल', 'विक्री', 'વેચ', 'ಮಾರಾಟ'],
    action: { type: 'navigate', target: 'create', roleNeeded: 'FARMER' },
    label: {
      en: 'How to sell my crop?',
      hi: 'मेरी फसल कैसे बेचें?',
      mr: 'माझे पीक कसे विकायचे?',
      gu: 'મારો પાક કેવી રીતે વેચવો?',
      kn: 'ನನ್ನ ಬೆಳೆ ಮಾರಾಟ ಹೇಗೆ?'
    },
    actionLabel: {
      en: 'Open List Crop Form',
      hi: 'फसल जोड़ने का फॉर्म खोलें',
      mr: 'पीक जोडण्याचा फॉर्म उघडा',
      gu: 'પાક ઉમેરવાનું ફોર્મ ખોલો',
      kn: 'ಬೆಳೆ ಸೇರಿಸುವ ಫಾರ್ಮ್ ತೆರೆಯಿರಿ'
    },
    steps: {
      en: [
        '1. Make sure your role at the top is Farmer (👨‍🌾).',
        '2. Tap the green "+ List Crop" button.',
        '3. Pick your crop name, weight, and price.',
        '4. Type your village and district.',
        '5. Tap the green Submit button. Buyers will see it!'
      ],
      hi: [
        '1. ऊपर देखें कि आपका रोल "किसान" (👨‍🌾) है।',
        '2. हरा "+ List Crop" बटन दबाएं।',
        '3. अपनी फसल का नाम, वज़न और भाव चुनें।',
        '4. अपना गांव और जिला लिखें।',
        '5. हरा सेव बटन दबाएं। खरीदार तुरंत देख पाएंगे!'
      ],
      mr: [
        '1. वर तुमची भूमिका "शेतकरी" (👨‍🌾) आहे का ते पहा.',
        '2. हिरवे "+ List Crop" बटण दाबा.',
        '3. पिकाचे नाव, वजन आणि भाव निवडा.',
        '4. तुमचे गाव आणि जिल्हा लिहा.',
        '5. सेव्ह बटण दाबा. खरेदीदार लगेच पाहू शकतील!'
      ],
      gu: [
        '1. ઉપર તમારી ભૂમિકા "ખેડૂત" (👨‍🌾) છે તે જુઓ.',
        '2. લીલું "+ List Crop" બટન દબાવો.',
        '3. પાકનું નામ, વજન અને ભાવ પસંદ કરો.',
        '4. તમારું ગામ અને જિલ્લો લખો.',
        '5. સેવ બટન દબાવો. ખરીદદારો જોઈ શકશે!'
      ],
      kn: [
        '1. ಮೇಲೆ ನಿಮ್ಮ ಪಾತ್ರ "ರೈತ" (👨‍🌾) ಆಗಿದೆಯೇ ನೋಡಿ.',
        '2. ಹಸಿರು "+ List Crop" ಬಟನ್ ಒತ್ತಿ.',
        '3. ಬೆಳೆ ಹೆಸರು, ತೂಕ ಮತ್ತು ಬೆಲೆ ಆರಿಸಿ.',
        '4. ನಿಮ್ಮ ಊರು ಮತ್ತು ಜಿಲ್ಲೆ ಬರೆಯಿರಿ.',
        '5. ಸೇವ್ ಬಟನ್ ಒತ್ತಿ. ಖರೀದಿದಾರರಿಗೆ ಕಾಣಿಸುತ್ತದೆ!'
      ]
    }
  },
  {
    id: 'buy',
    icon: '🛒',
    keywords: ['buy', 'purchase', 'order', 'shop', 'khari', 'kharid', 'kharidna', 'kharedi', 'kone', 'checkout', 'खरीद', 'खरेदी', 'ખરીદ', 'ಖರೀದಿ'],
    action: { type: 'navigate', target: 'listings' },
    label: {
      en: 'How to buy crops?',
      hi: 'फसल कैसे खरीदें?',
      mr: 'पीक कसे खरेदी करायचे?',
      gu: 'પાક કેવી રીતે ખરીદવો?',
      kn: 'ಬೆಳೆ ಖರೀದಿಸುವುದು ಹೇಗೆ?'
    },
    actionLabel: {
      en: 'See Available Crops',
      hi: 'उपलब्ध फसलें देखें',
      mr: 'उपलब्ध पिके पहा',
      gu: 'ઉપલબ્ધ પાક જુઓ',
      kn: 'ಲಭ್ಯ ಬೆಳೆಗಳನ್ನು ನೋಡಿ'
    },
    steps: {
      en: [
        '1. Open the Listings page and tap any crop card.',
        '2. Check price, weight, and seller rating ⭐.',
        '3. Want a lower price? Tap "Negotiate" to bargain.',
        '4. Ready to buy? Tap "Buy Now" to pay safely.'
      ],
      hi: [
        '1. लिस्टिंग पेज खोलें और किसी भी फसल कार्ड पर दबाएं।',
        '2. भाव, वज़न और किसान की रेटिंग ⭐ देखें।',
        '3. कम भाव चाहिए? "Negotiate" दबाकर मोलभाव करें।',
        '4. खरीदने के लिए "Buy Now" दबाकर सुरक्षित भुगतान करें।'
      ],
      mr: [
        '1. लिस्टिंग पेज उघडून कोणत्याही पीक कार्डवर दाबा.',
        '2. भाव, वजन आणि शेतकऱ्याचे रेटिंग ⭐ पहा.',
        '3. भाव कमी हवा असल्यास "Negotiate" दाबा.',
        '4. खरेदीसाठी "Buy Now" दाबून सुरक्षित पेमेंट करा.'
      ],
      gu: [
        '1. લિસ્ટિંગ પેજ ખોલી કોઈપણ પાક કાર્ડ દબાવો.',
        '2. ભાવ, વજન અને ખેડૂતની રેટિંગ ⭐ જુઓ.',
        '3. ભાવતાલ માટે "Negotiate" દબાવો.',
        '4. ખરીદવા માટે "Buy Now" દબાવી સુરક્ષિત ચૂકવણી કરો.'
      ],
      kn: [
        '1. ಲಿಸ್ಟಿಂಗ್ ಪುಟ ತೆರೆದು ಯಾವುದೇ ಬೆಳೆ ಕಾರ್ಡ್ ಒತ್ತಿ.',
        '2. ಬೆಲೆ, ತೂಕ ಮತ್ತು ರೈತರ ರೇಟಿಂಗ್ ⭐ ನೋಡಿ.',
        '3. ಚೌಕಾಸಿ ಮಾಡಲು "Negotiate" ಒತ್ತಿ.',
        '4. ಖರೀದಿಗೆ "Buy Now" ಒತ್ತಿ ಸುರಕ್ಷಿತವಾಗಿ ಪಾವತಿಸಿ.'
      ]
    }
  },
  {
    id: 'market',
    icon: '📈',
    keywords: ['price', 'rate', 'mandi', 'market', 'bhav', 'daam', 'bajar', 'bazaar', 'trend', 'chart', 'भाव', 'दाम', 'मंडी', 'बाजारभाव', 'મંડી', 'ಬೆಲೆ', 'ಮಾರುಕಟ್ಟೆ'],
    action: { type: 'navigate', target: 'market' },
    label: {
      en: 'Check today’s mandi price',
      hi: 'आज का मंडी भाव देखें',
      mr: 'आजचा बाजारभाव पहा',
      gu: 'આજનો મંડી ભાવ જુઓ',
      kn: 'ಇಂದಿನ ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ನೋಡಿ'
    },
    actionLabel: {
      en: 'Open Market Prices',
      hi: 'मंडी भाव पेज खोलें',
      mr: 'बाजारभाव पेज उघडा',
      gu: 'મંડી ભાવ પેજ ખોલો',
      kn: 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಪುಟ ತೆರೆಯಿರಿ'
    },
    steps: {
      en: [
        '1. Open "Market Prices" from the top bar.',
        '2. Choose your crop (like Wheat, Paddy, Chana).',
        '3. Look at the big green price box — that is today’s rate.',
        '4. 📈 means prices are going UP (good time to sell). 📉 means going DOWN.'
      ],
      hi: [
        '1. ऊपर से "Market Prices" खोलें।',
        '2. अपनी फसल चुनें (जैसे गेहूं, धान, चना)।',
        '3. बड़े हरे बॉक्स में आज का सही भाव दिखेगा।',
        '4. 📈 का मतलब भाव बढ़ रहा है (बेचने का अच्छा समय)। 📉 मतलब घट रहा है।'
      ],
      mr: [
        '1. वरून "Market Prices" उघडा.',
        '2. तुमचे पीक निवडा (गहू, भात, हरभरा).',
        '3. मोठ्या हिरव्या बॉक्समध्ये आजचा भाव दिसेल.',
        '4. 📈 म्हणजे भाव वाढत आहेत. 📉 म्हणजे कमी होत आहेत.'
      ],
      gu: [
        '1. ઉપરથી "Market Prices" ખોલો.',
        '2. તમારો પાક પસંદ કરો (ઘઉં, ડાંગર, ચણા).',
        '3. મોટા લીલા બોક્સમાં આજનો ભાવ દેખાશે.',
        '4. 📈 એટલે ભાવ વધી રહ્યા છે. 📉 એટલે ઘટી રહ્યા છે.'
      ],
      kn: [
        '1. ಮೇಲಿಂದ "Market Prices" ತೆರೆಯಿರಿ.',
        '2. ನಿಮ್ಮ ಬೆಳೆ ಆರಿಸಿ (ಗೋಧಿ, ಭತ್ತ, ಕಡಲೆ).',
        '3. ದೊಡ್ಡ ಹಸಿರು ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಇಂದಿನ ಬೆಲೆ ಕಾಣಿಸುತ್ತದೆ.',
        '4. 📈 ಅಂದರೆ ಬೆಲೆ ಏರುತ್ತಿದೆ. 📉 ಅಂದರೆ ಇಳಿಯುತ್ತಿದೆ.'
      ]
    }
  },
  {
    id: 'chat',
    icon: '💬',
    keywords: ['chat', 'talk', 'message', 'bargain', 'negotiate', 'offer', 'baat', 'molbhav', 'deal', 'vataghati', 'bhashan', 'बात', 'चैट', 'मोलभाव', 'सौदा', 'वाटाघाटी', 'વાત', 'ಮಾತುಕತೆ', 'ಚಾಟ್'],
    action: { type: 'navigate', target: 'chat' },
    label: {
      en: 'How to bargain in chat?',
      hi: 'चैट में मोलभाव कैसे करें?',
      mr: 'चॅटमध्ये वाटाघाटी कशा करायच्या?',
      gu: 'ચેટમાં ભાવતાલ કેવી રીતે કરવો?',
      kn: 'ಚಾಟ್‌ನಲ್ಲಿ ಚೌಕಾಸಿ ಹೇಗೆ?'
    },
    actionLabel: {
      en: 'Open Deal Room',
      hi: 'चैट (Deal Room) खोलें',
      mr: 'चॅट (Deal Room) उघडा',
      gu: 'ચેટ (Deal Room) ખોલો',
      kn: 'ಚಾಟ್ (Deal Room) ತೆರೆಯಿರಿ'
    },
    steps: {
      en: [
        '1. Open "Deal Room" (or tap Negotiate on a crop).',
        '2. Tap a quick sentence button or press the mic 🎤 to speak.',
        '3. Tap the yellow ₹ button to send your price offer.',
        '4. The other person taps "Accept Offer" to lock the deal!'
      ],
      hi: [
        '1. "Deal Room" खोलें (या फसल पर Negotiate दबाएं)।',
        '2. बने-बनाए छोटे वाक्य दबाएं या माइक 🎤 दबाकर बोलें।',
        '3. अपना भाव भेजने के लिए पीला ₹ बटन दबाएं।',
        '4. दूसरा व्यक्ति "Accept Offer" दबाएगा तो सौदा पक्का!'
      ],
      mr: [
        '1. "Deal Room" उघडा.',
        '2. तयार वाक्य दाबा किंवा माइक 🎤 दाबून बोला.',
        '3. भाव पाठवण्यासाठी पिवळे ₹ बटण दाबा.',
        '4. समोरचा व्यक्ती "Accept Offer" दाबल्यावर सौदा पक्का!'
      ],
      gu: [
        '1. "Deal Room" ખોલો.',
        '2. તૈಯાર વાક્ય દબાવો અથવા માઈક 🎤 દબાવી બોલો.',
        '3. ભાવ મોકલવા પીળું ₹ બટન દબાવો.',
        '4. સામેની વ્યક્તિ "Accept Offer" દબાવે એટલે સોદો પાક્કો!'
      ],
      kn: [
        '1. "Deal Room" ತೆರೆಯಿರಿ.',
        '2. ಸಿದ್ಧ ವಾಕ್ಯ ಒತ್ತಿ ಅಥವಾ ಮೈಕ್ 🎤 ಒತ್ತಿ ಮಾತನಾಡಿ.',
        '3. ಬೆಲೆ ಕಳುಹಿಸಲು ಹಳದಿ ₹ ಬಟನ್ ಒತ್ತಿ.',
        '4. ಇನ್ನೊಬ್ಬರು "Accept Offer" ಒತ್ತಿದರೆ ಒಪ್ಪಂದ ಪಕ್ಕಾ!'
      ]
    }
  },
  {
    id: 'escrow',
    icon: '🛡️',
    keywords: ['escrow', 'safe', 'payment', 'money', 'pay', 'trust', 'fraud', 'cheat', 'paisa', 'paise', 'rupaye', 'bhugtan', 'surakshit', 'पैसा', 'पैसे', 'पेमेंट', 'सुरक्षित', 'भुगतान', 'ચૂકવણી', 'ಹಣ', 'ಪಾವತಿ'],
    action: { type: 'navigate', target: 'chat' },
    label: {
      en: 'Is my money safe? (Escrow)',
      hi: 'क्या मेरा पैसा सुरक्षित है?',
      mr: 'माझे पैसे सुरक्षित आहेत का?',
      gu: 'શું મારા પૈસા સુરક્ષિત છે?',
      kn: 'ನನ್ನ ಹಣ ಸುರಕ್ಷಿತವೇ?'
    },
    actionLabel: {
      en: 'See Escrow in Deal Room',
      hi: 'एस्क्रो सुरक्षा देखें',
      mr: 'एस्क्रो सुरक्षा पहा',
      gu: 'એસ્ક્રો સુરક્ષા જુઓ',
      kn: 'ಎಸ್ಕ್ರೋ ಸುರಕ್ಷತೆ ನೋಡಿ'
    },
    steps: {
      en: [
        '1. Yes! Cultiv8 holds the money safely in the middle (Escrow).',
        '2. Buyer pays first → money stays locked 🔒.',
        '3. Farmer delivers the crop and taps "Mark Delivered".',
        '4. Buyer checks the crop and taps "Release Funds".',
        '5. Money goes straight to the farmer! No cheating.'
      ],
      hi: [
        '1. हाँ! Cultiv8 पैसे को बीच में सुरक्षित रखता है (Escrow)।',
        '2. खरीदार पहले पैसा देता है → पैसा लॉक 🔒 रहता है।',
        '3. किसान फसल भेजकर "Mark Delivered" दबाता है।',
        '4. खरीदार फसल देखकर "Release Funds" दबाता है।',
        '5. पूरा पैसा सीधे किसान को मिल जाता है! कोई धोखा नहीं।'
      ],
      mr: [
        '1. होय! Cultiv8 पैसे मध्ये सुरक्षित ठेवते (Escrow).',
        '2. खरेदीदार आधी पैसे भरतो → पैसे लॉक 🔒 राहतात.',
        '3. शेतकरी माल पाठवून "Mark Delivered" दाबतो.',
        '4. खरेदीदार माल पाहून "Release Funds" दाबतो.',
        '5. पैसे थेट शेतकऱ्याला मिळतात! फसवणूक होत नाही.'
      ],
      gu: [
        '1. હા! Cultiv8 પૈસા વચ્ચે સુરક્ષિત રાખે છે (Escrow).',
        '2. ખરીદદાર પહેલા પૈસા આપે → પૈસા લોક 🔒 રહે છે.',
        '3. ખેડૂત માલ મોકલીને "Mark Delivered" દબાવે છે.',
        '4. ખરીદદાર માલ જોઈને "Release Funds" દબાવે છે.',
        '5. પૈસા સીધા ખેડૂતને મળે છે! કોઈ છેતરપિંડી નહીં.'
      ],
      kn: [
        '1. ಹೌದು! Cultiv8 ಹಣವನ್ನು ಮಧ್ಯದಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಇಡುತ್ತದೆ (Escrow).',
        '2. ಖರೀದಿದಾರ ಮೊದಲು ಹಣ ಕೊಡುತ್ತಾರೆ → ಹಣ ಲಾಕ್ 🔒 ಇರುತ್ತದೆ.',
        '3. ರೈತ ಬೆಳೆ ಕಳುಹಿಸಿ "Mark Delivered" ಒತ್ತುತ್ತಾರೆ.',
        '4. ಖರೀದಿದಾರ ಬೆಳೆ ನೋಡಿ "Release Funds" ಒತ್ತುತ್ತಾರೆ.',
        '5. ಹಣ ನೇರವಾಗಿ ರೈತರಿಗೆ ಸೇರುತ್ತದೆ! ಯಾವುದೇ ಮೋಸ ಇಲ್ಲ.'
      ]
    }
  },
  {
    id: 'knowledge',
    icon: '📚',
    keywords: ['knowledge', 'tip', 'advice', 'scheme', 'subsidy', 'weather', 'rain', 'storage', 'yojana', 'sarkar', 'mausam', 'jankari', 'योजना', 'मौसम', 'जानकारी', 'सलाह', 'माहिती', 'માહિતી', 'ಯೋಜನೆ', 'ಮಾಹಿತಿ'],
    action: { type: 'navigate', target: 'knowledge' },
    label: {
      en: 'Farming tips & schemes',
      hi: 'खेती सलाह और सरकारी योजनाएं',
      mr: 'शेती सल्ला आणि योजना',
      gu: 'ખેતી સલાહ અને યોજનાઓ',
      kn: 'ಕೃಷಿ ಸಲಹೆ ಮತ್ತು ಯೋಜನೆಗಳು'
    },
    actionLabel: {
      en: 'Open Knowledge Hub',
      hi: 'जानकारी पेज खोलें',
      mr: 'माहिती पेज उघडा',
      gu: 'માહિતી પેજ ખોલો',
      kn: 'ಜ್ಞಾನ ಕೇಂದ್ರ ತೆರೆಯಿರಿ'
    },
    steps: {
      en: [
        '1. Open "Knowledge Hub" from the top menu.',
        '2. Tap buttons like STORAGE, WEATHER, or SCHEMES.',
        '3. Look at the yellow 💡 box for a quick action tip!'
      ],
      hi: [
        '1. ऊपर से "Knowledge Hub" खोलें।',
        '2. STORAGE (भंडारण), WEATHER (मौसम), या SCHEMES (योजना) बटन दबाएं।',
        '3. पीले 💡 बॉक्स में आसान काम की सलाह पढ़ें!'
      ],
      mr: [
        '1. वरून "Knowledge Hub" उघडा.',
        '2. STORAGE, WEATHER किंवा SCHEMES बटण दाबा.',
        '3. पिवळ्या 💡 बॉक्समध्ये सोपा सल्ला वाचा!'
      ],
      gu: [
        '1. ઉપરથી "Knowledge Hub" ખોલો.',
        '2. STORAGE, WEATHER કે SCHEMES બટન દબાવો.',
        '3. પીળા 💡 બોક્સમાં સરળ સલાહ વાંચો!'
      ],
      kn: [
        '1. ಮೇಲಿಂದ "Knowledge Hub" ತೆರೆಯಿರಿ.',
        '2. STORAGE, WEATHER ಅಥವಾ SCHEMES ಬಟನ್ ಒತ್ತಿ.',
        '3. ಹಳದಿ 💡 ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಸುಲಭ ಸಲಹೆ ಓದಿ!'
      ]
    }
  },
  {
    id: 'language',
    icon: '🌐',
    keywords: ['language', 'hindi', 'marathi', 'gujarati', 'kannada', 'english', 'bhasha', 'bhasa', 'translate', 'भाषा', 'हिंदी', 'मराठी', 'ગુજરાતી', 'ಕನ್ನಡ', 'ಭಾಷೆ'],
    action: null,
    label: {
      en: 'Change app language',
      hi: 'ऐप की भाषा बदलें',
      mr: 'अ‍ॅपची भाषा बदला',
      gu: 'એપની ભાષા બદલો',
      kn: 'ಆಪ್ ಭಾಷೆ ಬದಲಿಸಿ'
    },
    steps: {
      en: [
        '1. You can tap EN / HI / MR / GU / KN right at the top of this box!',
        '2. Or tap your profile icon in the top-right corner.',
        '3. The whole app switches to your language immediately.'
      ],
      hi: [
        '1. इसी बॉक्स में ऊपर EN / HI / MR / GU / KN दबाकर भाषा बदलें!',
        '2. या ऊपर दाईं ओर प्रोफाइल फोटो पर दबाएं।',
        '3. पूरा ऐप तुरंत आपकी भाषा में हो जाएगा।'
      ],
      mr: [
        '1. या बॉक्सच्या वर EN / HI / MR / GU / KN दाबून भाषा बदला!',
        '2. किंवा वर उजव्या बाजूला प्रोफाइलवर दाबा.',
        '3. संपूर्ण अ‍ॅप लगेच तुमच्या भाषेत होईल.'
      ],
      gu: [
        '1. આ બોક્સની ઉપર EN / HI / MR / GU / KN દબાવી ભાષા બદલો!',
        '2. અથવા ઉપર જમણી બાજુ પ્રોફાઈલ પર દબાવો.',
        '3. આખી એપ તરત તમારી ભાષામાં થઈ જશે.'
      ],
      kn: [
        '1. ಈ ಬಾಕ್ಸ್‌ನ ಮೇಲೆ EN / HI / MR / GU / KN ಒತ್ತಿ ಭಾಷೆ ಬದಲಿಸಿ!',
        '2. ಅಥವಾ ಮೇಲೆ ಬಲಭಾಗದಲ್ಲಿ ಪ್ರೊಫೈಲ್ ಒತ್ತಿ.',
        '3. ಇಡೀ ಆಪ್ ತಕ್ಷಣ ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.'
      ]
    }
  }
];

export function matchGuideTopic(query) {
  const clean = (query || '').toLowerCase().trim();
  if (!clean) return null;

  let bestTopic = null;
  let bestScore = 0;

  for (const topic of GUIDE_TOPICS) {
    let score = 0;
    for (const kw of topic.keywords) {
      if (clean.includes(kw.toLowerCase())) {
        score += kw.length >= 4 ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }

  return bestScore > 0 ? bestTopic : null;
}
