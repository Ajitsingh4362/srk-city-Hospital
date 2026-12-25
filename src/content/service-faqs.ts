import { CONSULTATION_FEE, hospital, type L } from "./site";

type Faq = { q: L; a: L };

/**
 * Questions patients ask about each service, shown on that service's page.
 * The answers only repeat what the hospital has already said about itself; the doctor
 * should read any new medical statement before it is added here.
 */
export const serviceFaqs: Record<string, Faq[]> = {
  "maternity-delivery": [
    {
      q: { en: "Can we come for delivery at night?", hi: "क्या रात में डिलीवरी के लिए आ सकते हैं?" },
      a: { en: "Yes. The labour room and operation theatre at Shankar Chowk, Dumra are open 24 hours, every day. In labour, come straight to the hospital; no appointment is needed.", hi: "हाँ। शंकर चौक, डुमरा में लेबर रूम और ऑपरेशन थिएटर हर दिन 24 घंटे खुले हैं। प्रसव पीड़ा होने पर सीधे अस्पताल आएँ, अपॉइंटमेंट की ज़रूरत नहीं।" },
    },
    {
      q: { en: "What if a cesarean becomes necessary?", hi: "अगर सिजेरियन की ज़रूरत पड़ जाए तो?" },
      a: { en: "The operation theatre and anaesthesia team are in the same building, so the mother does not have to be moved to another hospital. An ICU is also available here.", hi: "ऑपरेशन थिएटर और एनेस्थीसिया टीम उसी बिल्डिंग में हैं, इसलिए माँ को दूसरे अस्पताल नहीं ले जाना पड़ता। आईसीयू भी यहीं है।" },
    },
    {
      q: { en: "Are pregnancy check-ups done here?", hi: "क्या गर्भावस्था की जाँच यहाँ होती है?" },
      a: { en: "Yes. Pregnancy check-ups are done in the OPD, Monday to Saturday, 10 AM to 6 PM, and blood and urine tests are done in our own lab.", hi: "हाँ। गर्भावस्था की जाँच ओपीडी में सोमवार से शनिवार, सुबह 10 से शाम 6 बजे होती है, और खून व पेशाब की जाँच हमारी अपनी लैब में।" },
    },
  ],
  "laparoscopic-surgery": [
    {
      q: { en: "Which operations are done by laparoscopy?", hi: "दूरबीन से कौन-कौन से ऑपरेशन होते हैं?" },
      a: { en: "Gallbladder, appendix and hernia operations. After examining you, the surgeon tells you whether laparoscopy suits your case.", hi: "पित्त की थैली, अपेंडिक्स और हर्निया के ऑपरेशन। जाँच के बाद सर्जन बताते हैं कि आपके लिए दूरबीन विधि सही है या नहीं।" },
    },
    {
      q: { en: "How is it different from an open operation?", hi: "यह बड़े चीरे वाले ऑपरेशन से कैसे अलग है?" },
      a: { en: "It is done through a few small cuts with a camera instead of one large cut. Patients usually have less pain, smaller scars and go home sooner.", hi: "इसमें एक बड़े चीरे की जगह कैमरे की मदद से कुछ छोटे छेदों से ऑपरेशन होता है। आमतौर पर दर्द कम होता है, निशान छोटे रहते हैं और मरीज़ जल्दी घर जाते हैं।" },
    },
    {
      q: { en: "Are the tests before surgery done at the hospital?", hi: "क्या ऑपरेशन से पहले की जाँच अस्पताल में ही होती है?" },
      a: { en: "Yes, blood, urine and other pre-operative tests are done in our own pathology lab.", hi: "हाँ, खून, पेशाब और ऑपरेशन से पहले की जाँचें हमारी अपनी पैथोलॉजी लैब में होती हैं।" },
    },
  ],
  "gallbladder-stone": [
    {
      q: { en: "What are the signs of a gallbladder stone?", hi: "पित्त की पथरी के लक्षण क्या हैं?" },
      a: { en: "Pain in the upper abdomen, vomiting and indigestion can be signs of gallstones. An ultrasound and a doctor's examination confirm it.", hi: "पेट के ऊपरी हिस्से में दर्द, उल्टी और अपच पित्त की पथरी के लक्षण हो सकते हैं। अल्ट्रासाउंड और डॉक्टर की जाँच से इसकी पुष्टि होती है।" },
    },
    {
      q: { en: "Is gallbladder surgery done by laparoscopy here?", hi: "क्या पित्त की थैली का ऑपरेशन दूरबीन से होता है?" },
      a: { en: "Yes. Where surgery is needed, the gallbladder can be removed by laparoscopy, through a few small cuts, at our hospital in Dumra, Sitamarhi.", hi: "हाँ। ऑपरेशन ज़रूरी होने पर डुमरा, सीतामढ़ी के हमारे अस्पताल में दूरबीन से, कुछ छोटे छेदों से पित्त की थैली निकाली जा सकती है।" },
    },
    {
      q: { en: "Which reports should I bring?", hi: "कौन-सी रिपोर्ट साथ लाएँ?" },
      a: { en: "Bring any ultrasound, blood reports and medicines you already have. The doctor will tell you if more tests are needed.", hi: "अल्ट्रासाउंड, खून की रिपोर्ट और जो दवाएँ चल रही हैं, साथ लाएँ। और जाँच की ज़रूरत होगी तो डॉक्टर बताएँगे।" },
    },
  ],
  "kidney-stone": [
    {
      q: { en: "What are the signs of a kidney stone?", hi: "किडनी की पथरी के लक्षण क्या हैं?" },
      a: { en: "Severe pain in the back or side, burning while passing urine, or blood in the urine. If the pain is very strong, come to our emergency, open 24×7.", hi: "कमर या पेट के किनारे तेज़ दर्द, पेशाब में जलन या पेशाब में खून। दर्द बहुत तेज़ हो तो हमारी इमरजेंसी में आएँ, जो 24×7 खुली है।" },
    },
    {
      q: { en: "Does every kidney stone need an operation?", hi: "क्या हर पथरी में ऑपरेशन करना पड़ता है?" },
      a: { en: "No. It depends on the size and position of the stone. After tests, the doctor advises either medicine or machine-assisted removal.", hi: "नहीं। यह पथरी के आकार और जगह पर निर्भर करता है। जाँच के बाद डॉक्टर दवा या मशीन द्वारा पथरी निकालने की सलाह देते हैं।" },
    },
    {
      q: { en: "Can the stone come back?", hi: "क्या पथरी दोबारा हो सकती है?" },
      a: { en: "It can. That is why we also advise you on how to prevent another stone after treatment.", hi: "हो सकती है। इसलिए इलाज के बाद हम यह सलाह भी देते हैं कि दोबारा पथरी से कैसे बचें।" },
    },
  ],
  hysterectomy: [
    {
      q: { en: "When is removal of the uterus advised?", hi: "बच्चेदानी निकालने की सलाह कब दी जाती है?" },
      a: { en: "It may be advised for fibroids, heavy bleeding or prolapse of the uterus. The doctor explains the other options first.", hi: "फाइब्रॉइड, ज़्यादा ब्लीडिंग या बच्चेदानी खिसकने पर इसकी सलाह दी जा सकती है। डॉक्टर पहले बाकी विकल्प समझाते हैं।" },
    },
    {
      q: { en: "Is an operation always necessary?", hi: "क्या ऑपरेशन हमेशा ज़रूरी होता है?" },
      a: { en: "No. We plan surgery only when it is the right choice for the patient.", hi: "नहीं। ऑपरेशन तभी किया जाता है जब वह मरीज़ के लिए सही हो।" },
    },
    {
      q: { en: "What care is given after the operation?", hi: "ऑपरेशन के बाद क्या देखभाल मिलती है?" },
      a: { en: "You stay in the ward under observation, and an ICU is available in the same building if needed. Follow-up visits are planned at discharge.", hi: "मरीज़ को वार्ड में निगरानी में रखा जाता है, और ज़रूरत पड़ने पर आईसीयू उसी बिल्डिंग में है। छुट्टी के समय फॉलो-अप तय किया जाता है।" },
    },
  ],
  "icu-ventilator": [
    {
      q: { en: "Is the ICU open at night?", hi: "क्या आईसीयू रात में भी खुला रहता है?" },
      a: { en: `Yes, the ICU works 24×7 with continuous nursing and monitoring. Call ${hospital.emergencyPhone} before you leave so that the team can get ready.`, hi: `हाँ, आईसीयू 24×7 चालू रहता है, लगातार नर्सिंग और मॉनिटरिंग के साथ। निकलने से पहले ${hospital.emergencyPhone} पर कॉल कर दें ताकि टीम तैयार रहे।` },
    },
    {
      q: { en: "Is a ventilator available?", hi: "क्या वेंटिलेटर की सुविधा है?" },
      a: { en: "Yes, ventilator support is available for patients who need help with breathing.", hi: "हाँ, जिन मरीज़ों को साँस लेने में सहायता चाहिए, उनके लिए वेंटिलेटर की सुविधा है।" },
    },
    {
      q: { en: "Who looks after ICU patients?", hi: "आईसीयू में मरीज़ की देखरेख कौन करता है?" },
      a: { en: "Dr. Shiv Shankar Mahto, MBBS (DMCH), DA (PMCH), who heads anaesthesiology and critical care, with a 24×7 nursing team.", hi: "डॉ. शिव शंकर महतो, MBBS (डीएमसीएच), DA (पीएमसीएच), जो एनेस्थीसियोलॉजी व क्रिटिकल केयर के प्रमुख हैं, और 24×7 नर्सिंग टीम।" },
    },
  ],
  "emergency-trauma": [
    {
      q: { en: "Do I need an appointment in an emergency?", hi: "क्या इमरजेंसी में अपॉइंटमेंट चाहिए?" },
      a: { en: "No. Come straight to Shankar Chowk, Dumra at any hour. The emergency department is open 24 hours, 365 days.", hi: "नहीं। किसी भी समय सीधे शंकर चौक, डुमरा आएँ। इमरजेंसी विभाग 24 घंटे, 365 दिन खुला है।" },
    },
    {
      q: { en: "Can an ambulance come to us?", hi: "क्या एम्बुलेंस हमारे पास आ सकती है?" },
      a: { en: `Yes. Call ${hospital.emergencyPhone}, tell us the place clearly, and the ambulance will be sent.`, hi: `हाँ। ${hospital.emergencyPhone} पर कॉल करें, जगह साफ़-साफ़ बताएँ, एम्बुलेंस भेजी जाएगी।` },
    },
    {
      q: { en: "Is there an operation theatre and ICU for accident patients?", hi: "क्या दुर्घटना के मरीज़ के लिए ऑपरेशन थिएटर और आईसीयू है?" },
      a: { en: "Yes. The operation theatre, ICU and pathology lab are in the same building as the emergency department.", hi: "हाँ। ऑपरेशन थिएटर, आईसीयू और पैथोलॉजी लैब इमरजेंसी वाली बिल्डिंग में ही हैं।" },
    },
  ],
  "general-surgery": [
    {
      q: { en: "Which operations are done at the hospital?", hi: "अस्पताल में कौन-से ऑपरेशन होते हैं?" },
      a: { en: "Hernia, appendix, gallbladder, kidney stone, uterus and other abdominal operations, both planned and emergency.", hi: "हर्निया, अपेंडिक्स, पित्त की थैली, किडनी की पथरी, बच्चेदानी और पेट के अन्य ऑपरेशन, योजनाबद्ध और इमरजेंसी दोनों।" },
    },
    {
      q: { en: "Is emergency surgery possible at night?", hi: "क्या रात में इमरजेंसी ऑपरेशन हो सकता है?" },
      a: { en: "Our emergency department and operation theatre serve patients round the clock. Call before you come, if you can, so that the team is ready.", hi: "हमारी इमरजेंसी और ऑपरेशन थिएटर 24 घंटे मरीज़ों के लिए हैं। हो सके तो आने से पहले कॉल कर दें, ताकि टीम तैयार रहे।" },
    },
    {
      q: { en: "Do we have to go to Patna or Muzaffarpur for surgery?", hi: "क्या ऑपरेशन के लिए पटना या मुज़फ़्फ़रपुर जाना पड़ेगा?" },
      a: { en: "Not for common operations. They are done here in Dumra, Sitamarhi, with anaesthesia, ICU and ward care in one building.", hi: "आम ऑपरेशनों के लिए नहीं। वे यहीं डुमरा, सीतामढ़ी में होते हैं, एनेस्थीसिया, आईसीयू और वार्ड एक ही बिल्डिंग में।" },
    },
  ],
  pathology: [
    {
      q: { en: "Which tests are done in the lab?", hi: "लैब में कौन-सी जाँचें होती हैं?" },
      a: { en: "Routine blood and urine tests, and the tests needed before an operation. Call us to ask about a particular test.", hi: "खून और पेशाब की सामान्य जाँच, और ऑपरेशन से पहले की जाँचें। किसी खास जाँच के बारे में कॉल करके पूछ लें।" },
    },
    {
      q: { en: "Do I have to go outside for tests?", hi: "क्या जाँच के लिए बाहर जाना पड़ता है?" },
      a: { en: "No, these tests are done inside the hospital, so the doctor gets the report faster.", hi: "नहीं, ये जाँचें अस्पताल के अंदर ही होती हैं, इसलिए डॉक्टर को रिपोर्ट जल्दी मिलती है।" },
    },
  ],
  "health-checkup": [
    {
      q: { en: "What does the health check-up include?", hi: "हेल्थ चेकअप में क्या-क्या होता है?" },
      a: { en: "A doctor's consultation, essential blood tests and personal advice, in one visit.", hi: "एक ही बार में डॉक्टर से परामर्श, ज़रूरी खून की जाँच और आपके लिए सलाह।" },
    },
    {
      q: { en: "Which problems can it find early?", hi: "इससे कौन-सी बीमारियाँ जल्दी पकड़ में आती हैं?" },
      a: { en: "Problems such as diabetes, high blood pressure and anaemia, which often give no clear signs at first.", hi: "शुगर, बीपी और खून की कमी जैसी समस्याएँ, जिनके लक्षण शुरू में अक्सर साफ़ नहीं होते।" },
    },
    {
      q: { en: "Do I have to come on an empty stomach?", hi: "क्या खाली पेट आना है?" },
      a: { en: "Some blood tests need fasting. Ask on the phone when you book, and tell us about medicines you take.", hi: "कुछ खून की जाँचें खाली पेट होती हैं। बुकिंग के समय फ़ोन पर पूछ लें, और जो दवाएँ चल रही हैं वे भी बताएँ।" },
    },
  ],
  "general-medicine": [
    {
      q: { en: "What are the OPD timings?", hi: "ओपीडी का समय क्या है?" },
      a: { en: "Monday to Saturday, 10 AM to 6 PM. The emergency department is open 24×7, on Sundays too.", hi: "सोमवार से शनिवार, सुबह 10 से शाम 6 बजे। इमरजेंसी 24×7 खुली है, रविवार को भी।" },
    },
    {
      q: { en: "How much is the consultation fee?", hi: "परामर्श शुल्क कितना है?" },
      a: { en: `₹${CONSULTATION_FEE}. You can pay it online by UPI when you book on this website.`, hi: `₹${CONSULTATION_FEE}। इस वेबसाइट पर बुकिंग करते समय यूपीआई से ऑनलाइन भुगतान कर सकते हैं।` },
    },
    {
      q: { en: "Can a patient be admitted if needed?", hi: "ज़रूरत पड़ने पर भर्ती हो सकते हैं?" },
      a: { en: "Yes. Ward beds and an ICU are available in the same building.", hi: "हाँ। वार्ड के बेड और आईसीयू उसी बिल्डिंग में हैं।" },
    },
  ],
  "dental-care": [
    {
      q: { en: "When is the free dental check-up?", hi: "निःशुल्क दाँत जाँच कब होती है?" },
      a: { en: "Every Tuesday, at SRK City Hospital, Shankar Chowk, Dumra.", hi: "हर मंगलवार, एसआरके सिटी हॉस्पिटल, शंकर चौक, डुमरा में।" },
    },
    {
      q: { en: "Can a decayed tooth be saved?", hi: "क्या सड़ा हुआ दाँत बच सकता है?" },
      a: { en: "Often, yes, with root canal treatment. The dentist examines the tooth and tells you whether it can be saved.", hi: "अक्सर हाँ, रूट कैनाल से। दंत चिकित्सक दाँत देखकर बताती हैं कि उसे बचाया जा सकता है या नहीं।" },
    },
    {
      q: { en: "Who is the dentist?", hi: "दाँतों की डॉक्टर कौन हैं?" },
      a: { en: "Dr. Preeti Rajguru, BDS, MDS. She does root canals, extractions, implants, crowns, braces and smile design.", hi: "डॉ. प्रीति राजगुरु, BDS, MDS। वे रूट कैनाल, दाँत निकालना, इम्प्लांट, कैप, तार और मुस्कान सुधार करती हैं।" },
    },
  ],
  ambulance: [
    {
      q: { en: "Which number should I call for the ambulance?", hi: "एम्बुलेंस के लिए किस नंबर पर कॉल करें?" },
      a: { en: `Call ${hospital.emergencyPhone}. If it is busy, try ${hospital.emergencyPhones.filter((p) => p !== hospital.emergencyPhone).join(" or ")}.`, hi: `${hospital.emergencyPhone} पर कॉल करें। व्यस्त हो तो ${hospital.emergencyPhones.filter((p) => p !== hospital.emergencyPhone).join(" या ")} पर करें।` },
    },
    {
      q: { en: "What should I tell on the phone?", hi: "फ़ोन पर क्या बताएँ?" },
      a: { en: "The patient's condition, the exact place with a landmark, and a number that will stay switched on.", hi: "मरीज़ की हालत, पास की पहचान के साथ सही जगह, और एक नंबर जो चालू रहे।" },
    },
    {
      q: { en: "Is the ambulance available at night?", hi: "क्या रात में एम्बुलेंस मिलती है?" },
      a: { en: "Yes, the ambulance service is available 24×7.", hi: "हाँ, एम्बुलेंस सेवा 24×7 उपलब्ध है।" },
    },
  ],
};

/** The services a patient reading one page is most likely to need next. */
export const relatedServices: Record<string, string[]> = {
  "maternity-delivery": ["hysterectomy", "icu-ventilator", "pathology"],
  "laparoscopic-surgery": ["gallbladder-stone", "general-surgery", "hysterectomy"],
  "gallbladder-stone": ["laparoscopic-surgery", "kidney-stone", "pathology"],
  "kidney-stone": ["gallbladder-stone", "general-surgery", "pathology"],
  hysterectomy: ["maternity-delivery", "laparoscopic-surgery", "general-surgery"],
  "icu-ventilator": ["emergency-trauma", "ambulance", "general-surgery"],
  "emergency-trauma": ["ambulance", "icu-ventilator", "general-surgery"],
  "general-surgery": ["laparoscopic-surgery", "gallbladder-stone", "icu-ventilator"],
  pathology: ["health-checkup", "general-medicine", "maternity-delivery"],
  "health-checkup": ["pathology", "general-medicine", "dental-care"],
  "general-medicine": ["health-checkup", "pathology", "icu-ventilator"],
  "dental-care": ["health-checkup", "general-medicine", "pathology"],
  ambulance: ["emergency-trauma", "icu-ventilator", "maternity-delivery"],
};
