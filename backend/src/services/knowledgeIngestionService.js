import KnowledgeArticle from '../models/KnowledgeArticle.js';
import { queryGrainPrices } from './marketDataService.js';

/**
 * Knowledge Ingestion Service
 * Responsible for gathering and generating daily articles across all languages.
 * Now follows a 'Master-Translation' pattern to ensure 100% parity.
 */

const SUPPORTED_LANGUAGES = ['en', 'hi', 'mr', 'gu', 'kn'];

const ADVISORY_TEMPLATES = {
    en: [
        {
            category: 'PRICE_TIMING',
            titles: ["Market Alert: {grain} prices on the rise", "Sell or Store? {grain} market analysis"],
            body_tmpl: "Based on recent arrival data and global cues, {grain} prices are currently experiencing a {trend} phase. Market analysts recommend that farmers keep a close watch on stock levels. If the {trend} continues, grain quality will be the primary factor in securing premium rates above ₹{modal}/quintal.",
            tip_tmpl: "Consider {action} your {grain} stocks to maximize your returns."
        },
        {
            category: 'STORAGE',
            titles: ["Protect your {grain} from Monsoon Humidity", "Scientific Storage for {grain}"],
            body_tmpl: "With the monsoon approaching, {grain} farmers must prioritize damp-proof storage solutions. Prolonged exposure to moisture can lead to mold growth. We recommend using airtight silos or metallic bins. Ensure bags are kept on elevated platforms to avoid ground moisture seepage.",
            tip_tmpl: "Maintain moisture below 12% for long-term {grain} storage."
        },
        {
            category: 'SCHEMES',
            titles: ["New Gov Subsidy for {grain} Farmers", "PM-Kisan Update: Scheme benefits expanded"],
            body_tmpl: "The Ministry of Agriculture has recently announced a revised framework for credit subsidies targeting {grain} growers. Eligibility criteria include mandatory land record seeding with Aadhaar. Early applicants can also avail of complimentary soil testing kits.",
            tip_tmpl: "Visit your local Krishi Vigyan Kendra to apply for the new {grain} subsidy."
        }
    ],
    hi: [
        {
            category: 'PRICE_TIMING',
            titles: ["बाजार अलर्ट: {grain} के दामों में उछाल", "बेचें या स्टोर करें? {grain} बाजार विश्लेषण"],
            body_tmpl: "हाल के डेटा और वैश्विक संकेतों के आधार पर, {grain} की कीमतें वर्तमान में {trend} चरण का अनुभव कर रही हैं। बाजार विश्लेषकों का सुझाव है कि किसान स्टॉक के स्तर पर कड़ी नजर रखें। यदि {trend} जारी रहता है, तो ₹{modal}/क्विंटल से अधिक प्रीमियम दरें प्राप्त करने में गुणवत्ता प्रमुख कारक होगी।",
            tip_tmpl: "अपने रिटर्न को अधिकतम करने के लिए अपने {grain} स्टॉक को {action} पर विचार करें।"
        },
        {
            category: 'STORAGE',
            titles: ["मानसून की नमी से अपने {grain} को बचाएं", "{grain} के लिए वैज्ञानिक भंडारण"],
            body_tmpl: "मानसून आने के साथ, {grain} किसानों को नमी-प्रूफ भंडारण समाधानों को प्राथमिकता देनी चाहिए। नमी के लंबे समय तक संपर्क में रहने से फफूंद लग सकती है। हम एयरटाइट साइलो या धातु के डिब्बों का उपयोग करने की सलाह देते हैं। सुनिश्चित करें कि बोरियों को जमीन की नमी से बचाने के लिए ऊंचे प्लेटफार्मों पर रखा जाए।",
            tip_tmpl: "लंबी अवधि के {grain} भंडारण के लिए नमी को 12% से नीचे बनाए रखें।"
        },
        {
            category: 'SCHEMES',
            titles: ["{grain} किसानों के लिए नई सरकारी सब्सिडी", "पीएम-किसान अपडेट: योजना के लाभों का विस्तार"],
            body_tmpl: "कृषि मंत्रालय ने हाल ही में {grain} उत्पादकों को लक्षित करते हुए ऋण सब्सिडी के लिए एक संशोधित ढांचे की घोषणा की है। पात्रता मानदंडों में आधार के साथ अनिवार्य भूमि रिकॉर्ड सीडिंग शामिल है। शुरुआती आवेदक मानार्थ मृदा परीक्षण किट का भी लाभ उठा सकते हैं।",
            tip_tmpl: "नई {grain} सब्सिडी के लिए आवेदन करने के लिए अपने स्थानीय कृषि विज्ञान केंद्र पर जाएं।"
        }
    ],
    mr: [
        {
            category: 'PRICE_TIMING',
            titles: ["बाजार अलर्ट: {grain} च्या दरात वाढ", "विक्री की साठवणूक? {grain} बाजार विश्लेषण"],
            body_tmpl: "अलीकडील डेटा आणि जागतिक संकेतांच्या आधारे, {grain} च्या किमती सध्या {trend} टप्प्यातून जात आहेत. तज्ज्ञांनी शेतकऱ्यांना साठवणुकीवर लक्ष ठेवण्याचा सल्ला दिला आहे. जर {trend} सुरू राहिला, तर ₹{modal}/क्विंटलपेक्षा जास्त दर मिळवण्यासाठी मालाची गुणवत्ता महत्त्वाची ठरेल.",
            tip_tmpl: "जास्तीत जास्त नफा मिळवण्यासाठी तुमच्या {grain} स्टॉकची {action} करण्याचा विचार करा."
        },
        {
            category: 'STORAGE',
            titles: ["पावसाळ्यातील आर्द्रतेपासून तुमच्या {grain} चे संरक्षण करा", "{grain} साठी वैज्ञानिक साठवणूक"],
            body_tmpl: "पावसाळा जवळ येत असल्याने, {grain} उत्पादकांनी ओलावा-रोधक साठवणुकीला प्राधान्य दिले पाहिजे. ओलाव्यामुळे बुरशीची वाढ होऊ शकते. आम्ही हवाबंध सायलो किंवा धातूच्या पिंपांचा वापर करण्याची शिफारस करतो. जमिनीतील ओलावा टाळण्यासाठी पोती उंचावर ठेवावीत.",
            tip_tmpl: "दीर्घकालीन {grain} साठवणुकीसाठी ओलावा १२% पेक्षा कमी ठेवावा."
        },
        {
            category: 'SCHEMES',
            titles: ["{grain} शेतकऱ्यांसाठी नवीन सरकारी सवलत", "पीएम-किसान अपडेट: योजनेच्या लाभांचा विस्तार"],
            body_tmpl: "कृषी मंत्रालयाने नुकतीच {grain} उत्पादकांसाठी क्रेडिट सबसिडीची नवीन रुपरेषा जाहीर केली आहे. पात्रतेसाठी आधार लिंक असलेले जमिनीचे पुरावे अनिवार्य आहेत. लवकर अर्ज करणाऱ्यांना मोफत माती परीक्षण किट देखील मिळू शकते.",
            tip_tmpl: "नवीन {grain} सबसिडीसाठी आपल्या जवळच्या कृषी विज्ञान केंद्राला भेट द्या."
        }
    ],
    gu: [
        {
            category: 'PRICE_TIMING',
            titles: ["બજાર એલર્ટ: {grain} ના ભાવમાં વધારો", "વેચાણ કે સંગ્રહ? {grain} બજાર વિશ્લેષણ"],
            body_tmpl: "તાજેતરના ડેટા અને વલણોના આધારે, {grain} ના ભાવ હાલમાં {trend} તબક્કામાંથી પસાર થઈ રહ્યા છે. નિષ્ણાતો ખેડૂતોને સ્ટોક પર નજર રાખવાની સલાહ આપે છે. જો {trend} ચાલુ રહેશે, તો ₹{modal}/ક્વિન્ટલથી વધુ ભાવ મેળવવા માટે ગુણવત્તા મુખ્ય પરિબળ રહેશે.",
            tip_tmpl: "તમારા વળતરને વધારવા માટે તમારા {grain} સ્ટોકનું {action} કરવા પર વિચાર કરો."
        },
        {
            category: 'STORAGE',
            titles: ["ચોમાસામાં તમારા {grain} ને ભેજથી બચાવો", "{grain} માટે વૈજ્ઞાનિક સંગ્રહ"],
            body_tmpl: "ચોમાસુ નજીક આવતા, {grain} ખેડૂતોએ ભેજ-રોધક સંગ્રહ ઉકેલોને પ્રાથમિકતા આપવી જોઈએ. ભેજથી ફૂગ લાગી શકે છે. અમે હવાચુસ્ત સાયલો વાપરવાની સલાહ આપીએ છીએ. ખાતરી કરો કે કોથળાઓને જમીનથી ઊંચા રાખવામાં આવે.",
            tip_tmpl: "લાંબા ગાળાના {grain} સંગ્રહ માટે ભેજ ૧૨% થી ઓછો રાખો."
        },
        {
            category: 'SCHEMES',
            titles: ["{grain} ખેડૂતો માટે નવી સરકારી સબસિડી", "પીએમ-કિસાન અપડેટ: યોજનાના લાભોનો વિસ્તાર"],
            body_tmpl: "કૃષિ મંત્રાલયે તાજેતરમાં {grain} ઉત્પાદકો માટે નવી સબસિડી યોજના જાહેર કરી છે. પાત્રતા માટે આધાર સાથે જમીનના રેકોર્ડ હોવા જરૂરી છે. વહેલા અરજદારોને માટી પરીક્ષણ કીટ પણ મળી શકે છે.",
            tip_tmpl: "નવી {grain} સબસિડી માટે તમારા નજીકના કૃષિ વિજ્ઞાન કેન્દ્રની મુલાકાત લો."
        }
    ],
    kn: [
        {
            category: 'PRICE_TIMING',
            titles: ["ಮಾರುಕಟ್ಟೆ ಎಚ್ಚರಿಕೆ: {grain} ಬೆಲೆಯಲ್ಲಿ ಏರಿಕೆ", "ಮಾರಾಟ ಅಥವಾ ಸಂಗ್ರಹ? {grain} ಮಾರುಕಟ್ಟೆ ವಿಲೇಷಣೆ"],
            body_tmpl: "ಇತ್ತೀಚಿನ ಅಂಕಿಅಂಶಗಳ ಆಧಾರದ ಮೇಲೆ, {grain} ಬೆಲೆಗಳು ಪ್ರಸ್ತುತ {trend} ಹಂತವನ್ನು ಅನುಭವಿಸುತ್ತಿವೆ. ರೈತರು ದಾಸ್ತಾನು ಮಟ್ಟದ ಮೇಲೆ ನಿಗಾ ಇಡಲು ಸೂಚಿಸಲಾಗಿದೆ. {trend} ಮುಂದುವರಿದರೆ, ₹{modal}/ಕ್ವಿಂಟಲ್‌ಗಿಂತ ಹೆಚ್ಚಿನ ದರವನ್ನು ಪಡೆಯಲು ಗುಣಮಟ್ಟವೇ ಪ್ರಮುಖ ಅಂಶವಾಗುತ್ತದೆ.",
            tip_tmpl: "ನಿಮ್ಮ ಆದಾಯವನ್ನು ಹೆಚ್ಚಿಸಲು ನಿಮ್ಮ {grain} ದಾಸ್ತಾನು {action} ಮಾಡಲು ಪರಿಗಣಿಸಿ."
        },
        {
            category: 'STORAGE',
            titles: ["ಮಳೆಗಾಲದ ತೇವಾಂಶದಿಂದ ನಿಮ್ಮ {grain} ಅನ್ನು ರಕ್ಷಿಸಿ", "{grain} ಗಾಗಿ ವೈಜ್ಞಾನಿಕ ಸಂಗ್ರಹಣೆ"],
            body_tmpl: "ಮಳೆಗಾಲ ಸಮೀಪಿಸುತ್ತಿದ್ದಂತೆ, {grain} ಬೆಳೆಗಾರರು ತೇವಾಂಶ-ನಿರೋಧಕ ಸಂಗ್ರಹಣೆಗೆ ಆದ್ಯತೆ ನೀಡಬೇಕು. ತೇವಾಂಶದಿಂದ ಶಿಲೀಂಧ್ರ ಬೆಳೆಯಬಹುದು. ನಾವು ಗಾಳಿ ಆಡದ ಸೈಲೋಗಳನ್ನು ಬಳಸಲು ಶಿಫಾರಸು ಮಾಡುತ್ತೇವೆ. ನೆಲದ ತೇವಾಂಶ ತಗುಲದಂತೆ ಚೀಲಗಳನ್ನು ಎತ್ತರದ ಜಾಗದಲ್ಲಿ ಇರಿಸಿ.",
            tip_tmpl: "ದೀರ್ಘಕಾಲದ {grain} ಸಂಗ್ರಹಣೆಗಾಗಿ ತೇವಾಂಶವನ್ನು ೧೨% ಕ್ಕಿಂತ ಕಡಿಮೆ ಇರಿಸಿ."
        },
        {
            category: 'SCHEMES',
            titles: ["{grain} ರೈತರಿಗೆ ಹೊಸ ಸರ್ಕಾರಿ ಸಹಾಯಧನ", "ಪಿಎಂ-ಕಿಸಾನ್ ಅಪ್‌ಡೇಟ್: ಯೋಜನೆಯ ಪ್ರಯೋಜನಗಳ ವಿಸ್ತರಣೆ"],
            body_tmpl: "ಕೃಷಿ ಸಚಿವಾಲಯವು ಇತ್ತೀಚೆಗೆ {grain} ಬೆಳೆಗಾರರಿಗೆ ಹೊಸ ಸಹಾಯಧನ ಯೋಜನೆಯನ್ನು ಘೋಷಿಸಿದೆ. ಅರ್ಹತೆಗಾಗಿ ಆಧಾರ್‌ನೊಂದಿಗೆ ಭೂ ದಾಖಲೆಗಳನ್ನು ಹೊಂದಿರುವುದು ಕಡ್ಡಾಯವಾಗಿದೆ. ಮುಂಚಿತವಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸುವವರಿಗೆ ಮಣ್ಣು ಪರೀಕ್ಷೆ ಕಿಟ್‌ಗಳು ಉಚಿತವಾಗಿ ಸಿಗಬಹುದು.",
            tip_tmpl: "ಹೊಸ {grain} ಸಹಾಯಧನಕ್ಕಾಗಿ ನಿಮ್ಮ ಹತ್ತಿರದ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ."
        }
    ]
};

const WEATHER_TEMPLATES = {
    en: { title: "Weather Advisory: Light showers expected", body: "The Meteorological Department (IMD) predicts light rain and increased humidity. Ensure your harvest is covered with tarpaulins.", tip: "Do not leave grains in the open mandi yard overnight." },
    hi: { title: "मौसम अलर्ट: हल्की बारिश की संभावना", body: "मौसम विभाग (IMD) ने हल्की बारिश और नमी बढ़ने का अनुमान लगाया है। सुनिश्चित करें कि आपकी फसल तिरपाल से ढकी हो।", tip: "अनाज को रात भर खुले मंडी प्रांगण में न छोड़ें।" },
    mr: { title: "हवामान इशारा: हलक्या पावसाची शक्यता", body: "हवामान विभागाने (IMD) हलका पाऊस आणि वाढत्या आर्द्रतेचा अंदाज वर्तवला आहे. तुमचा शेतमाल ताดपत्रीने झाकून ठेवा.", tip: "शेतमाल रात्रभर खुल्या मैदानात सोडू नका." },
    gu: { title: "હવામાન વિશેષજ્ઞ: હળવા વરસાદની આગાહી", body: "હવામાન વિભાગ (IMD) હળવા વરસાદ અને વધતા ભેજની આગાહી કરે છે. ખાતરી કરો કે પાક તાડપત્રીથી ઢંકાયેલો હોય.", tip: "અનાજને રાત્રે ખુલ્લામાં ન છોડો." },
    kn: { title: "ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ: ಹಗುರ ಮಳೆ ನಿರೀಕ್ಷೆ", body: "ಹವಾಮಾನ ಇಲಾಖೆ (IMD) ಹಗುರ ಮಳೆ ಮತ್ತು ಹೆಚ್ಚಿದ ತೇವಾಂಶವನ್ನು ಮುನ್ಸೂಚನೆ ನೀಡಿದೆ. ನಿಮ್ಮ ಬೆಳೆಯನ್ನು ಪ್ಲಾಸ್ಟಿಕ್ ಹಾಳೆಯಿಂದ ಮುಚ್ಚಿ.", tip: "ಧಾನ್ಯಗಳನ್ನು ರಾತ್ರಿಯಿಡೀ ತೆರೆದ ಮೈದಾನದಲ್ಲಿ ಬಿಡಬೇಡಿ." }
};

const GRAINS = ['Wheat', 'Paddy', 'Maize', 'Soybean', 'Chana'];

/**
 * Generates daily articles.
 * Forces 100% parity by generating a MASTER set and translating it.
 */
export async function generateDailyArticles() {
    console.log('🚀 Starting Parity-First Daily Knowledge Ingestion...');

    try {
        const finalArticles = [];

        // --- STEP 1: GENERATE MASTER SET (IN MEMORY) ---
        // This ensures the COUNT and TOPICS are identical for all languages.
        const masterDefinition = [];

        // 1.1 Market Insight Masters (one for each grain)
        for (const grain of GRAINS) {
            masterDefinition.push({ type: 'MARKET', grain });
        }

        // 1.2 Advisory Masters (Storage & Schemes)
        masterDefinition.push({ type: 'ADVISORY', index: 1, grain: 'Wheat' }); // Storage
        masterDefinition.push({ type: 'ADVISORY', index: 2, grain: 'Maize' }); // Schemes

        // 1.3 Weather Master
        masterDefinition.push({ type: 'WEATHER' });

        // --- STEP 2: REPLICATE MASTER TO ALL LANGUAGES ---
        for (const lang of SUPPORTED_LANGUAGES) {
            const langTpls = ADVISORY_TEMPLATES[lang] || ADVISORY_TEMPLATES.en;
            const weatherTpl = WEATHER_TEMPLATES[lang] || WEATHER_TEMPLATES.en;

            for (const item of masterDefinition) {
                if (item.type === 'MARKET') {
                    const prices = await queryGrainPrices(item.grain);
                    const latest = (prices && prices.length > 0) ? prices[0] : null;
                    const trend = latest?.analytics?.trend_direction || 'STABLE';
                    const modal = latest?.prices?.modal || '2100';

                    const tpl = langTpls.find(t => t.category === 'PRICE_TIMING') || ADVISORY_TEMPLATES.en[0];
                    finalArticles.push({
                        title: tpl.titles[0].replace(/{grain}/g, item.grain),
                        grain: item.grain,
                        category: 'PRICE_TIMING',
                        content_text: tpl.body_tmpl.replace(/{grain}/g, item.grain).replace(/{trend}/g, trend.toLowerCase()).replace(/{modal}/g, modal),
                        actionable_tip: tpl.tip_tmpl.replace(/{grain}/g, item.grain).replace(/{action}/g, trend === 'UP' ? (lang === 'en' ? 'holding' : 'साठवणूक') : (lang === 'en' ? 'selling' : 'विक्री')),
                        source: 'market',
                        language: lang
                    });
                }
                else if (item.type === 'ADVISORY') {
                    const tpl = langTpls[item.index] || ADVISORY_TEMPLATES.en[item.index];
                    finalArticles.push({
                        title: tpl.titles[0].replace(/{grain}/g, item.grain),
                        grain: item.grain,
                        category: tpl.category,
                        content_text: tpl.body_tmpl.replace(/{grain}/g, item.grain).replace(/{trend}/g, 'typical').replace(/{modal}/g, 'N/A'),
                        actionable_tip: tpl.tip_tmpl.replace(/{grain}/g, item.grain),
                        source: 'ai-generator',
                        language: lang
                    });
                }
                else if (item.type === 'WEATHER') {
                    finalArticles.push({
                        title: weatherTpl.title,
                        grain: "General",
                        category: "WEATHER",
                        content_text: weatherTpl.body,
                        actionable_tip: weatherTpl.tip,
                        source: "weather",
                        language: lang
                    });
                }
            }
        }

        // --- STEP 3: SAVE TO DB ---
        if (finalArticles.length > 0) {
            // Clean slate for today to avoid count drift during testing
            const startOfDay = new Date();
            startOfDay.setHours(0, 0, 0, 0);
            await KnowledgeArticle.deleteMany({ createdAt: { $gte: startOfDay } });

            await KnowledgeArticle.insertMany(finalArticles);
            console.log(`✅ Successfully generated ${finalArticles.length} localized articles (${finalArticles.length / SUPPORTED_LANGUAGES.length} per language).`);

            // Cleanup
            const threeDaysAgo = new Date();
            threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);
            await KnowledgeArticle.deleteMany({ createdAt: { $lt: threeDaysAgo } });
        }

        return finalArticles;
    } catch (error) {
        console.error('❌ Knowledge Parity Ingestion failed:', error);
    }
}
