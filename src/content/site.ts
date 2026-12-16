/**
 * All hospital content lives here, in English and Hindi.
 * Pages only read from this file, so in phase 2 (admin panel) this file
 * can be swapped for database queries without touching the pages.
 */

export type Locale = "hi" | "en";
export const locales: Locale[] = ["hi", "en"];
export const defaultLocale: Locale = "hi";
export type L = { en: string; hi: string };

export const t = (v: L, lang: Locale) => v[lang];

export const features = {
  /** Set false to hide the dental section and Dr. Preeti Rajguru everywhere. */
  dental: true,
};

export const hospital = {
  name: { en: "SRK City Hospital & Research Center", hi: "एसआरके सिटी हॉस्पिटल एंड रिसर्च सेंटर" },
  shortName: { en: "SRK City Hospital", hi: "एसआरके सिटी हॉस्पिटल" },
  place: { en: "Dumra, Sitamarhi", hi: "डुमरा, सीतामढ़ी" },
  tagline: {
    en: "Surgery, maternity, ICU & 24×7 emergency — under one roof in Sitamarhi",
    hi: "सर्जरी, प्रसूति, आईसीयू और 24×7 इमरजेंसी — सीतामढ़ी में एक ही छत के नीचे",
  },
  address: {
    en: "Shankar Chowk, Dumra, Sitamarhi, Bihar",
    hi: "शंकर चौक, डुमरा, सीतामढ़ी, बिहार",
  },
  /** Used in Google's address data. */
  street: "Shankar Chowk, Dumra",
  city: "Sitamarhi",
  phones: ["7970786440", "9472026402"],
  emergencyPhone: "7970786440",
  /** Emergency helpline numbers, in the order they should be tried. */
  emergencyPhones: ["7970786440", "9472026402"],
  whatsapp: "917970786440",
  email: "srkcityhospitlandresearchcenter@gmail.com",
  mapQuery: "SRK City Hospital Shankar Chowk Dumra Sitamarhi Bihar",
  hours: {
    opd: { en: "OPD: Mon – Sat, 10:00 AM – 6:00 PM", hi: "ओपीडी: सोम – शनि, सुबह 10 – शाम 6 बजे" },
    emergency: { en: "Emergency, ICU & delivery: open 24×7", hi: "इमरजेंसी, आईसीयू और डिलीवरी: 24×7 खुला" },
  },
  /** Shown on the About page. */
  owner: {
    name: { en: "Dr. Shabnam Ara", hi: "डॉ. शबनम आरा" },
    role: { en: "Director, SRK City Hospital", hi: "निदेशक, एसआरके सिटी हॉस्पिटल" },
    phone: "7970786440",
    photo: "/images/dr-shabnam-ara-clinic.webp",
  },
};

export const telHref = (n: string) => `tel:+91${n}`;
export const waHref = (text?: string) =>
  `https://wa.me/${hospital.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(hospital.mapQuery)}&output=embed`;
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hospital.mapQuery)}`;

export type IconName =
  | "baby" | "scan" | "stone" | "kidney" | "heartPulse" | "siren" | "flask"
  | "scissors" | "clipboard" | "stethoscope" | "smile" | "ambulance" | "bed";

export type Service = {
  slug: string;
  icon: IconName;
  title: L;
  short: L;
  body: L;
  /** Conditions and operations treated in this department. */
  treats: L[];
  points: L[];
  image?: string;
  featured?: boolean;
  dental?: boolean;
};

export const services: Service[] = [
  {
    slug: "maternity-delivery",
    icon: "baby",
    featured: true,
    title: { en: "Normal & Cesarean Delivery", hi: "नॉर्मल एवं सिजेरियन डिलीवरी" },
    short: {
      en: "Round-the-clock labour room and operation theatre for safe childbirth.",
      hi: "सुरक्षित प्रसव के लिए 24 घंटे लेबर रूम और ऑपरेशन थिएटर।",
    },
    body: {
      en: "Our maternity unit is ready day and night. Normal deliveries are handled in a dedicated labour room, and if a cesarean section becomes necessary, the operation theatre and anaesthesia team are available on the spot — no transfer, no delay.",
      hi: "हमारी प्रसूति यूनिट दिन-रात तैयार रहती है। नॉर्मल डिलीवरी अलग लेबर रूम में होती है, और ज़रूरत पड़ने पर सिजेरियन के लिए ऑपरेशन थिएटर व एनेस्थीसिया टीम वहीं उपलब्ध रहती है — न रेफर, न देरी।",
    },
    treats: [
      { en: "Normal delivery", hi: "नॉर्मल डिलीवरी" },
      { en: "Cesarean section", hi: "सिजेरियन ऑपरेशन" },
      { en: "Pregnancy check-ups", hi: "गर्भावस्था जाँच" },
      { en: "Care after delivery", hi: "प्रसव के बाद देखभाल" },
    ],
    points: [
      { en: "24-hour normal & cesarean delivery", hi: "24 घंटे नॉर्मल व सिजेरियन डिलीवरी" },
      { en: "On-site anaesthesia & critical care", hi: "अस्पताल में ही एनेस्थीसिया व क्रिटिकल केयर" },
      { en: "Antenatal check-ups and post-delivery care", hi: "गर्भावस्था जाँच और प्रसव के बाद देखभाल" },
    ],
  },
  {
    slug: "laparoscopic-surgery",
    icon: "scan",
    featured: true,
    title: { en: "Laparoscopic Surgery", hi: "दूरबीन विधि से ऑपरेशन" },
    short: {
      en: "Keyhole surgery: smaller cuts, less pain, faster recovery.",
      hi: "छोटा चीरा, कम दर्द और जल्दी रिकवरी।",
    },
    body: {
      en: "Many operations that once needed a large incision can now be done through a few small cuts using a camera (laparoscope). Patients usually feel less pain, lose less blood and return home sooner.",
      hi: "जिन ऑपरेशनों में पहले बड़ा चीरा लगता था, वे अब कैमरे (दूरबीन) की मदद से कुछ छोटे छेदों से किए जा सकते हैं। इसमें आमतौर पर दर्द कम होता है, खून कम बहता है और मरीज़ जल्दी घर लौटते हैं।",
    },
    treats: [
      { en: "Gallbladder", hi: "पित्त की थैली" },
      { en: "Appendix", hi: "अपेंडिक्स" },
      { en: "Hernia", hi: "हर्निया" },
    ],
    points: [
      { en: "Gallbladder, appendix, hernia and more", hi: "पित्त की थैली, अपेंडिक्स, हर्निया आदि" },
      { en: "Shorter hospital stay", hi: "अस्पताल में कम दिन रुकना" },
      { en: "Smaller scars", hi: "छोटे निशान" },
    ],
  },
  {
    slug: "gallbladder-stone",
    icon: "stone",
    featured: true,
    title: { en: "Gallbladder Stone Surgery", hi: "पित्त की थैली में पथरी का ऑपरेशन" },
    short: {
      en: "Diagnosis and surgical treatment of gallstones.",
      hi: "पित्त की पथरी की जाँच और ऑपरेशन।",
    },
    body: {
      en: "Gallstones can cause pain in the upper abdomen, vomiting and indigestion. After an ultrasound and consultation, our surgeons advise the right treatment, including laparoscopic removal of the gallbladder where needed.",
      hi: "पित्त की पथरी से पेट के ऊपरी हिस्से में दर्द, उल्टी और अपच हो सकती है। अल्ट्रासाउंड और परामर्श के बाद हमारे सर्जन सही इलाज की सलाह देते हैं, ज़रूरत पड़ने पर दूरबीन विधि से ऑपरेशन भी।",
    },
    treats: [
      { en: "Gallstones", hi: "पित्त की पथरी" },
      { en: "Upper abdominal pain", hi: "पेट के ऊपरी हिस्से में दर्द" },
      { en: "Vomiting and indigestion", hi: "उल्टी और अपच" },
    ],
    points: [
      { en: "Consultation and investigations", hi: "परामर्श और जाँच" },
      { en: "Laparoscopic cholecystectomy", hi: "दूरबीन से पित्त की थैली का ऑपरेशन" },
      { en: "Post-operative follow-up", hi: "ऑपरेशन के बाद फॉलो-अप" },
    ],
  },
  {
    slug: "kidney-stone",
    icon: "kidney",
    featured: true,
    title: { en: "Kidney Stone Treatment", hi: "किडनी में पथरी का ऑपरेशन" },
    short: {
      en: "Machine-assisted removal of kidney and urinary stones.",
      hi: "मशीन द्वारा किडनी व मूत्र-पथरी का इलाज।",
    },
    body: {
      en: "Kidney stones can cause severe back and side pain, burning urine or blood in the urine. Depending on the size and position of the stone, our team advises medicine or machine-assisted removal.",
      hi: "किडनी की पथरी से कमर व पेट के किनारे तेज़ दर्द, पेशाब में जलन या खून आ सकता है। पथरी के आकार और जगह के अनुसार दवा या मशीन द्वारा ऑपरेशन की सलाह दी जाती है।",
    },
    treats: [
      { en: "Kidney stone", hi: "किडनी की पथरी" },
      { en: "Urinary stone", hi: "मूत्र-पथरी" },
      { en: "Back and side pain", hi: "कमर व पेट के किनारे दर्द" },
      { en: "Burning or blood in urine", hi: "पेशाब में जलन या खून" },
    ],
    points: [
      { en: "Evaluation of stone size and position", hi: "पथरी के आकार व जगह की जाँच" },
      { en: "Machine-assisted stone removal", hi: "मशीन द्वारा पथरी निकालना" },
      { en: "Advice to prevent recurrence", hi: "दोबारा पथरी न बने, इसकी सलाह" },
    ],
  },
  {
    slug: "hysterectomy",
    icon: "heartPulse",
    title: { en: "Uterus (Hysterectomy) Surgery", hi: "बच्चेदानी का ऑपरेशन" },
    short: {
      en: "Gynaecological surgery with careful pre- and post-operative care.",
      hi: "स्त्री रोग सर्जरी, ऑपरेशन से पहले और बाद में पूरी देखभाल।",
    },
    body: {
      en: "For conditions such as fibroids, heavy bleeding or prolapse, removal of the uterus may be advised. We explain every option clearly and plan surgery only when it is the right choice for the patient.",
      hi: "फाइब्रॉइड, ज़्यादा ब्लीडिंग या बच्चेदानी खिसकने जैसी समस्याओं में बच्चेदानी निकालने की सलाह दी जा सकती है। हम हर विकल्प साफ़-साफ़ समझाते हैं और ऑपरेशन तभी करते हैं जब वह मरीज़ के लिए सही हो।",
    },
    treats: [
      { en: "Fibroids", hi: "फाइब्रॉइड" },
      { en: "Heavy bleeding", hi: "ज़्यादा ब्लीडिंग" },
      { en: "Uterine prolapse", hi: "बच्चेदानी खिसकना" },
    ],
    points: [
      { en: "Detailed consultation", hi: "विस्तृत परामर्श" },
      { en: "Safe anaesthesia and monitoring", hi: "सुरक्षित एनेस्थीसिया और निगरानी" },
      { en: "Recovery support", hi: "रिकवरी में सहयोग" },
    ],
  },
  {
    slug: "icu-ventilator",
    icon: "bed",
    featured: true,
    title: { en: "ICU & Ventilator", hi: "आईसीयू एवं वेंटिलेटर" },
    short: {
      en: "Intensive care beds with monitoring and ventilator support.",
      hi: "मॉनिटरिंग और वेंटिलेटर सुविधा वाले आईसीयू बेड।",
    },
    body: {
      en: "Critically ill patients are cared for in our ICU under the supervision of a specialist in anaesthesiology and critical care medicine, with continuous monitoring and ventilator support when required.",
      hi: "गंभीर मरीज़ों की देखभाल हमारे आईसीयू में एनेस्थीसियोलॉजी व क्रिटिकल केयर विशेषज्ञ की देखरेख में होती है — लगातार मॉनिटरिंग और ज़रूरत पड़ने पर वेंटिलेटर के साथ।",
    },
    treats: [
      { en: "Critically ill patients", hi: "गंभीर मरीज़" },
      { en: "Breathing support", hi: "साँस की सहायता (वेंटिलेटर)" },
      { en: "Care after major surgery", hi: "बड़े ऑपरेशन के बाद देखभाल" },
    ],
    points: [
      { en: "Critical care specialist on site", hi: "क्रिटिकल केयर विशेषज्ञ उपलब्ध" },
      { en: "Ventilator support", hi: "वेंटिलेटर सुविधा" },
      { en: "24×7 nursing and monitoring", hi: "24×7 नर्सिंग और मॉनिटरिंग" },
    ],
  },
  {
    slug: "emergency-trauma",
    icon: "siren",
    featured: true,
    title: { en: "24×7 Emergency & Trauma Care", hi: "24×7 इमरजेंसी एवं ट्रॉमा केयर" },
    short: {
      en: "Accidents, injuries and sudden illness — treated any hour.",
      hi: "दुर्घटना, चोट या अचानक बीमारी — किसी भी समय इलाज।",
    },
    body: {
      en: "Our emergency department never closes. Accident and trauma patients are stabilised immediately, with operation theatre, ICU and pathology available in the same building.",
      hi: "हमारा इमरजेंसी विभाग कभी बंद नहीं होता। दुर्घटना और चोट के मरीज़ों को तुरंत संभाला जाता है — ऑपरेशन थिएटर, आईसीयू और पैथोलॉजी उसी बिल्डिंग में उपलब्ध हैं।",
    },
    treats: [
      { en: "Accidents", hi: "दुर्घटना" },
      { en: "Injuries", hi: "चोट" },
      { en: "Sudden illness", hi: "अचानक बीमारी" },
    ],
    points: [
      { en: "Open 24 hours, 365 days", hi: "24 घंटे, 365 दिन खुला" },
      { en: "Trauma and accident care", hi: "ट्रॉमा व दुर्घटना का इलाज" },
      { en: "Ambulance service", hi: "एम्बुलेंस सेवा" },
    ],
  },
  {
    slug: "general-surgery",
    icon: "scissors",
    featured: true,
    title: { en: "General & Major Surgery", hi: "सभी प्रकार के ऑपरेशन" },
    short: {
      en: "Fully equipped operation theatres for planned and emergency surgery.",
      hi: "योजनाबद्ध और इमरजेंसी सर्जरी के लिए पूरी तरह सुसज्जित ऑपरेशन थिएटर।",
    },
    body: {
      en: "From hernia and appendix to major abdominal surgery, our operation theatres and surgical team handle a wide range of procedures, supported by in-house anaesthesia and ICU care.",
      hi: "हर्निया और अपेंडिक्स से लेकर पेट की बड़ी सर्जरी तक, हमारे ऑपरेशन थिएटर और सर्जिकल टीम कई तरह के ऑपरेशन करते हैं — अस्पताल में ही एनेस्थीसिया और आईसीयू सपोर्ट के साथ।",
    },
    treats: [
      { en: "Hernia", hi: "हर्निया" },
      { en: "Appendix", hi: "अपेंडिक्स" },
      { en: "Abdominal surgery", hi: "पेट की सर्जरी" },
    ],
    points: [
      { en: "Modern operation theatres", hi: "आधुनिक ऑपरेशन थिएटर" },
      { en: "Hernia, appendix, abdominal surgery", hi: "हर्निया, अपेंडिक्स, पेट की सर्जरी" },
      { en: "Post-operative ward care", hi: "ऑपरेशन के बाद वार्ड में देखभाल" },
    ],
  },
  {
    slug: "pathology",
    icon: "flask",
    featured: true,
    title: { en: "Modern Pathology Lab", hi: "आधुनिक पैथोलॉजी यूनिट" },
    short: {
      en: "Blood, urine and other tests inside the hospital.",
      hi: "खून, पेशाब व अन्य जाँचें अस्पताल में ही।",
    },
    body: {
      en: "An in-house pathology unit means faster reports and quicker treatment decisions, especially in emergencies and before surgery.",
      hi: "अस्पताल में ही पैथोलॉजी होने से रिपोर्ट जल्दी मिलती है और इलाज का फ़ैसला तेज़ी से होता है — खासकर इमरजेंसी और ऑपरेशन से पहले।",
    },
    treats: [
      { en: "Blood tests", hi: "खून की जाँच" },
      { en: "Urine tests", hi: "पेशाब की जाँच" },
      { en: "Pre-operative tests", hi: "ऑपरेशन से पहले की जाँच" },
    ],
    points: [
      { en: "Routine blood and urine tests", hi: "खून और पेशाब की सामान्य जाँच" },
      { en: "Pre-operative investigations", hi: "ऑपरेशन से पहले की जाँचें" },
      { en: "Quick reports", hi: "जल्दी रिपोर्ट" },
    ],
  },
  {
    slug: "health-checkup",
    icon: "clipboard",
    title: { en: "Total Health Check-up", hi: "टोटल हेल्थ चेकअप" },
    short: {
      en: "Complete body check-up packages for the whole family.",
      hi: "पूरे परिवार के लिए संपूर्ण शरीर जाँच।",
    },
    body: {
      en: "Regular check-ups catch problems like diabetes, blood pressure and anaemia early. Our health check-up covers consultation and the essential tests in one visit.",
      hi: "नियमित जाँच से शुगर, बीपी और खून की कमी जैसी समस्याएँ जल्दी पकड़ में आती हैं। हमारे हेल्थ चेकअप में एक ही बार में परामर्श और ज़रूरी जाँचें हो जाती हैं।",
    },
    treats: [
      { en: "Diabetes", hi: "शुगर" },
      { en: "Blood pressure", hi: "बीपी" },
      { en: "Anaemia", hi: "खून की कमी" },
    ],
    points: [
      { en: "Doctor consultation", hi: "डॉक्टर से परामर्श" },
      { en: "Essential blood tests", hi: "ज़रूरी खून की जाँच" },
      { en: "Personalised advice", hi: "व्यक्तिगत सलाह" },
    ],
  },
  {
    slug: "general-medicine",
    icon: "stethoscope",
    title: { en: "OPD & General Medicine", hi: "ओपीडी एवं जनरल मेडिसिन" },
    short: {
      en: "Fever, infections, BP, sugar and everyday illnesses.",
      hi: "बुखार, संक्रमण, बीपी, शुगर और रोज़मर्रा की बीमारियाँ।",
    },
    body: {
      en: "Our OPD treats common and chronic illnesses — fever, infections, diabetes, blood pressure, stomach problems and more — and admits patients when closer care is needed.",
      hi: "हमारी ओपीडी में सामान्य और पुरानी बीमारियों का इलाज होता है — बुखार, संक्रमण, शुगर, बीपी, पेट की समस्याएँ आदि — और ज़रूरत पड़ने पर भर्ती की सुविधा।",
    },
    treats: [
      { en: "Fever", hi: "बुखार" },
      { en: "Infections", hi: "संक्रमण" },
      { en: "Diabetes and BP", hi: "शुगर और बीपी" },
      { en: "Stomach problems", hi: "पेट की समस्याएँ" },
    ],
    points: [
      { en: "Daily OPD", hi: "रोज़ ओपीडी" },
      { en: "Chronic disease management", hi: "पुरानी बीमारियों का इलाज" },
      { en: "Indoor admission", hi: "भर्ती की सुविधा" },
    ],
  },
  {
    slug: "dental-care",
    icon: "smile",
    dental: true,
    title: { en: "Dental Care", hi: "दाँतों का इलाज" },
    short: {
      en: "Root canal, implants, braces and smile design.",
      hi: "रूट कैनाल, इम्प्लांट, तार और मुस्कान सुधार।",
    },
    body: {
      en: "Complete dental treatment under one roof — saving decayed teeth with root canal treatment, painless extraction, implants, crowns, braces for crooked teeth and cosmetic smile design. Free dental check-up every Tuesday.",
      hi: "दाँतों का संपूर्ण इलाज एक ही जगह — रूट कैनाल से सड़े दाँत बचाना, बिना दर्द दाँत निकालना, इम्प्लांट, कैप, टेढ़े दाँतों के लिए तार और मुस्कान सुधार। हर मंगलवार निःशुल्क दंत जाँच।",
    },
    treats: [
      { en: "Root canal", hi: "रूट कैनाल" },
      { en: "Tooth extraction", hi: "दाँत निकालना" },
      { en: "Implants and crowns", hi: "इम्प्लांट व कैप" },
      { en: "Braces", hi: "टेढ़े दाँतों के लिए तार" },
    ],
    points: [
      { en: "Root canal & painless extraction", hi: "रूट कैनाल व बिना दर्द दाँत निकालना" },
      { en: "Dental implants & crowns", hi: "डेंटल इम्प्लांट व कैप" },
      { en: "Free check-up every Tuesday", hi: "हर मंगलवार निःशुल्क जाँच" },
    ],
  },
  {
    slug: "ambulance",
    icon: "ambulance",
    title: { en: "Ambulance Service", hi: "एम्बुलेंस सेवा" },
    short: {
      en: "Call us and our ambulance comes to you.",
      hi: "कॉल करें, एम्बुलेंस आप तक पहुँचेगी।",
    },
    body: {
      en: "In an emergency, call our helpline. Our ambulance brings the patient to the hospital, where the emergency team is ready on arrival.",
      hi: "इमरजेंसी में हमारी हेल्पलाइन पर कॉल करें। एम्बुलेंस मरीज़ को अस्पताल लाती है, जहाँ पहुँचते ही इमरजेंसी टीम तैयार रहती है।",
    },
    treats: [
      { en: "Emergency pick-up", hi: "इमरजेंसी में मरीज़ को लाना" },
      { en: "Accident cases", hi: "दुर्घटना के मामले" },
    ],
    points: [
      { en: "Available 24×7", hi: "24×7 उपलब्ध" },
      { en: "Direct to emergency", hi: "सीधे इमरजेंसी तक" },
      { en: "One call away", hi: "बस एक कॉल पर" },
    ],
  },
];

export const visibleServices = () => services.filter((s) => features.dental || !s.dental);

export type Doctor = {
  slug: string;
  name: L;
  role: L;
  degrees: string;
  /** Short qualification line for small badges. */
  short: string;
  speciality: L;
  bio: L;
  photo?: string;
  initials: string;
  dental?: boolean;
};

export const doctors: Doctor[] = [
  {
    slug: "dr-shabnam-ara",
    name: { en: "Dr. Shabnam Ara", hi: "डॉ. शबनम आरा" },
    role: { en: "Director", hi: "निदेशक" },
    degrees: "BAMS (NAMCH, Muzaffarpur) · Reg. No. 3606",
    short: "BAMS (NAMCH)",
    speciality: { en: "Hospital Director · Consultant Ayurvedic Physician", hi: "अस्पताल निदेशक · आयुर्वेदिक चिकित्सक" },
    bio: {
      en: "Dr. Shabnam Ara leads SRK City Hospital with one aim: that families of Sitamarhi get complete, honest and affordable treatment close to home. She also consults in Ayurveda for general health, women's health, lifestyle disorders and wellness.",
      hi: "डॉ. शबनम आरा एक ही लक्ष्य के साथ एसआरके सिटी हॉस्पिटल का नेतृत्व करती हैं — सीतामढ़ी के परिवारों को घर के पास ही पूरा, ईमानदार और किफ़ायती इलाज मिले। वे सामान्य स्वास्थ्य, महिला स्वास्थ्य, जीवनशैली से जुड़ी बीमारियों और आयुर्वेदिक वेलनेस के लिए परामर्श भी देती हैं।",
    },
    photo: "/images/dr-shabnam-ara-clinic.webp",
    initials: "SA",
  },
  {
    slug: "dr-shiv-shankar-mahto",
    name: { en: "Dr. Shiv Shankar Mahto", hi: "डॉ. शिव शंकर महतो" },
    role: { en: "Chief Medical Officer", hi: "मुख्य चिकित्सा अधिकारी" },
    degrees: "MBBS (DMCH, Darbhanga) · DA (PMCH, Patna)",
    short: "MBBS · DA (PMCH)",
    speciality: {
      en: "General Physician & Surgeon · Anaesthesiology & Critical Care",
      hi: "जेनरल फिजिशियन एवं सर्जन · एनेस्थीसियोलॉजी व क्रिटिकल केयर",
    },
    bio: {
      en: "Trained at DMCH Darbhanga and PMCH Patna, Dr. Mahto heads the departments of anaesthesiology and critical care medicine, and oversees surgery, ICU and emergency care.",
      hi: "डीएमसीएच दरभंगा और पीएमसीएच पटना से प्रशिक्षित डॉ. महतो एनेस्थीसियोलॉजी व क्रिटिकल केयर विभाग के प्रमुख हैं और सर्जरी, आईसीयू व इमरजेंसी की देखरेख करते हैं।",
    },
    photo: "/images/dr-shiv-shankar-mahto-office.webp",
    initials: "SM",
  },
  {
    slug: "dr-preeti-rajguru",
    dental: true,
    name: { en: "Dr. Preeti Rajguru", hi: "डॉ. प्रीति राजगुरु" },
    role: { en: "Dental Surgeon", hi: "दंत चिकित्सक" },
    degrees: "BDS (Govt. Dental College, Mumbai) · MDS (Govt. College & Research Institute, Bangalore) · Ex-Resident (YCM, Pune)",
    short: "BDS · MDS",
    speciality: { en: "Dentistry", hi: "दंत चिकित्सा" },
    bio: {
      en: "Dr. Rajguru provides complete dental care, from root canal treatment and implants to braces and smile design.",
      hi: "डॉ. राजगुरु दाँतों का संपूर्ण इलाज करती हैं — रूट कैनाल और इम्प्लांट से लेकर तार और मुस्कान सुधार तक।",
    },
    photo: "/images/dr-preeti-rajguru.webp",
    initials: "PR",
  },
];

export const visibleDoctors = () => doctors.filter((d) => features.dental || !d.dental);

export const stats: { value: string; label: L }[] = [
  { value: "24×7", label: { en: "Emergency & delivery", hi: "इमरजेंसी व डिलीवरी" } },
  { value: "ICU", label: { en: "With ventilator support", hi: "वेंटिलेटर सुविधा सहित" } },
  { value: "10+", label: { en: "Specialities & services", hi: "विशेषज्ञता व सेवाएँ" } },
  { value: "OT", label: { en: "Modern operation theatres", hi: "आधुनिक ऑपरेशन थिएटर" } },
];

export const whyUs: { title: L; text: L }[] = [
  {
    title: { en: "Everything under one roof", hi: "सब कुछ एक ही छत के नीचे" },
    text: {
      en: "OPD, emergency, operation theatres, ICU and pathology in one building — no running between places.",
      hi: "ओपीडी, इमरजेंसी, ऑपरेशन थिएटर, आईसीयू और पैथोलॉजी एक ही बिल्डिंग में — इधर-उधर भागने की ज़रूरत नहीं।",
    },
  },
  {
    title: { en: "Specialist-led critical care", hi: "विशेषज्ञ की देखरेख में क्रिटिकल केयर" },
    text: {
      en: "Anaesthesia and ICU are led by a DA (PMCH) specialist, so surgery and serious cases are handled safely.",
      hi: "एनेस्थीसिया और आईसीयू डीए (पीएमसीएच) विशेषज्ञ के नेतृत्व में — सर्जरी और गंभीर मरीज़ सुरक्षित हाथों में।",
    },
  },
  {
    title: { en: "Never closed", hi: "कभी बंद नहीं" },
    text: {
      en: "Emergency, delivery and ICU run 24 hours a day, every day of the year.",
      hi: "इमरजेंसी, डिलीवरी और आईसीयू साल के हर दिन 24 घंटे चालू।",
    },
  },
  {
    title: { en: "Close to home", hi: "घर के पास" },
    text: {
      en: "Quality treatment at Shankar Chowk, Dumra — no need to travel to Patna or Muzaffarpur for common surgeries.",
      hi: "शंकर चौक, डुमरा में अच्छा इलाज — आम ऑपरेशनों के लिए पटना या मुज़फ़्फ़रपुर जाने की ज़रूरत नहीं।",
    },
  },
];

export const faqs: { q: L; a: L }[] = [
  {
    q: { en: "Is the hospital open at night?", hi: "क्या अस्पताल रात में खुला रहता है?" },
    a: {
      en: "Yes. Emergency, delivery and ICU are open 24×7. OPD runs Monday to Saturday, 10 AM to 6 PM.",
      hi: "हाँ। इमरजेंसी, डिलीवरी और आईसीयू 24×7 खुले रहते हैं। ओपीडी सोमवार से शनिवार, सुबह 10 से शाम 6 बजे तक।",
    },
  },
  {
    q: { en: "How do I book an appointment?", hi: "अपॉइंटमेंट कैसे बुक करें?" },
    a: {
      en: "Fill the form on our contact page, message us on WhatsApp, or simply call. For emergencies, come directly — no appointment needed.",
      hi: "संपर्क पेज पर फॉर्म भरें, व्हाट्सऐप करें या सीधे कॉल करें। इमरजेंसी में सीधे आएँ — अपॉइंटमेंट की ज़रूरत नहीं।",
    },
  },
  {
    q: { en: "Is there an ambulance?", hi: "क्या एम्बुलेंस की सुविधा है?" },
    a: {
      en: "Yes, call our emergency number and the ambulance will be sent.",
      hi: "हाँ, हमारे इमरजेंसी नंबर पर कॉल करें, एम्बुलेंस भेजी जाएगी।",
    },
  },
  {
    q: { en: "Are tests done inside the hospital?", hi: "क्या जाँच अस्पताल में ही होती है?" },
    a: {
      en: "Yes, we have an in-house pathology unit for blood, urine and pre-operative tests.",
      hi: "हाँ, खून, पेशाब और ऑपरेशन से पहले की जाँच के लिए अस्पताल में ही पैथोलॉजी यूनिट है।",
    },
  },
];

/**
 * Real photos of the hospital, shown on the Gallery page.
 * w and h are the image size in pixels.
 */
export type GalleryPhoto = { src: string; alt: L; w: number; h: number };
export const gallery: GalleryPhoto[] = [
  { src: "/images/building-front.webp", w: 900, h: 1600, alt: { en: "Hospital main entrance", hi: "अस्पताल का मुख्य द्वार" } },
  { src: "/images/reception.webp", w: 1100, h: 1467, alt: { en: "Reception and registration desk", hi: "रिसेप्शन और रजिस्ट्रेशन डेस्क" } },
  { src: "/images/building-street.webp", w: 900, h: 1600, alt: { en: "Hospital building, Shankar Chowk", hi: "अस्पताल भवन, शंकर चौक" } },
];

/** Quick "what's the problem?" chips on the home page, each leading to a service. */
export const concerns: { label: L; slug: string }[] = [
  { label: { en: "Pregnancy & delivery", hi: "गर्भावस्था व डिलीवरी" }, slug: "maternity-delivery" },
  { label: { en: "Stomach pain / gallstone", hi: "पेट दर्द / पित्त की पथरी" }, slug: "gallbladder-stone" },
  { label: { en: "Kidney stone / back pain", hi: "किडनी पथरी / कमर दर्द" }, slug: "kidney-stone" },
  { label: { en: "Accident or injury", hi: "दुर्घटना या चोट" }, slug: "emergency-trauma" },
  { label: { en: "Hernia / appendix", hi: "हर्निया / अपेंडिक्स" }, slug: "laparoscopic-surgery" },
  { label: { en: "Fever, BP, sugar", hi: "बुखार, बीपी, शुगर" }, slug: "general-medicine" },
  { label: { en: "Uterus problems", hi: "बच्चेदानी की समस्या" }, slug: "hysterectomy" },
  { label: { en: "Blood tests", hi: "खून की जाँच" }, slug: "pathology" },
  { label: { en: "Toothache", hi: "दाँत दर्द" }, slug: "dental-care" },
  { label: { en: "Full body check-up", hi: "पूरे शरीर की जाँच" }, slug: "health-checkup" },
];

export const visibleConcerns = () => {
  const ok = new Set(visibleServices().map((s) => s.slug));
  return concerns.filter((c) => ok.has(c.slug));
};

/** The patient journey, shown as four steps. */
export const journey: { title: L; text: L }[] = [
  {
    title: { en: "Call or WhatsApp", hi: "कॉल या व्हाट्सऐप करें" },
    text: { en: "Tell us the problem; we fix a time or guide you to emergency.", hi: "समस्या बताइए; हम समय तय करेंगे या इमरजेंसी में मार्गदर्शन देंगे।" },
  },
  {
    title: { en: "Consultation & tests", hi: "परामर्श व जाँच" },
    text: { en: "The doctor examines you; tests are done in our own lab.", hi: "डॉक्टर जाँच करते हैं; टेस्ट हमारी अपनी लैब में होते हैं।" },
  },
  {
    title: { en: "Treatment", hi: "इलाज" },
    text: { en: "Medicine, surgery or ICU care — all in the same building.", hi: "दवा, सर्जरी या आईसीयू — सब एक ही बिल्डिंग में।" },
  },
  {
    title: { en: "Recovery & follow-up", hi: "रिकवरी व फॉलो-अप" },
    text: { en: "Ward care, discharge advice and follow-up visits.", hi: "वार्ड में देखभाल, छुट्टी के समय सलाह और फॉलो-अप।" },
  },
];
