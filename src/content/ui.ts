import type { L } from "./site";

/** Interface text (buttons, headings, labels) in both languages. */
export const ui = {
  nav: {
    home: { en: "Home", hi: "होम" },
    about: { en: "About", hi: "हमारे बारे में" },
    services: { en: "Services", hi: "सेवाएँ" },
    doctors: { en: "Doctors", hi: "डॉक्टर" },
    facilities: { en: "Facilities", hi: "सुविधाएँ" },
    gallery: { en: "Gallery", hi: "गैलरी" },
    contact: { en: "Contact", hi: "संपर्क" },
  },
  book: { en: "Book Appointment", hi: "अपॉइंटमेंट बुक करें" },
  patientLogin: { en: "Patient Login", hi: "पेशेंट लॉगिन" },
  callNow: { en: "Call Now", hi: "अभी कॉल करें" },
  emergency: { en: "Emergency", hi: "इमरजेंसी" },
  emergencyBar: { en: "24×7 Emergency & Ambulance", hi: "24×7 इमरजेंसी व एम्बुलेंस" },
  whatsapp: { en: "WhatsApp", hi: "व्हाट्सऐप" },
  viewAll: { en: "View all", hi: "सभी देखें" },
  learnMore: { en: "Learn more", hi: "और जानें" },
  directions: { en: "Get directions", hi: "रास्ता देखें" },
  hero: {
    eyebrow: { en: "Dumra, Sitamarhi · Open 24×7", hi: "डुमरा, सीतामढ़ी · 24×7 खुला" },
    title1: { en: "Complete care,", hi: "पूरा इलाज," },
    rotating: { en: ["close to home.", "every hour.", "with kindness."], hi: ["घर के पास।", "हर पल साथ।", "भरोसे के साथ।"] },
    sub: {
      en: "Surgery, maternity, ICU, pathology and round-the-clock emergency — all in one hospital at Shankar Chowk, Dumra.",
      hi: "सर्जरी, प्रसूति, आईसीयू, पैथोलॉजी और 24 घंटे इमरजेंसी — शंकर चौक, डुमरा में एक ही अस्पताल में।",
    },
    badge: { en: "Emergency open now", hi: "इमरजेंसी अभी खुली है" },
  },
  sections: {
    servicesEyebrow: { en: "What we treat", hi: "हमारी सेवाएँ" },
    servicesTitle: { en: "Specialised care for every stage of life", hi: "जीवन के हर पड़ाव के लिए विशेष देखभाल" },
    whyEyebrow: { en: "Why SRK City Hospital", hi: "एसआरके सिटी हॉस्पिटल क्यों" },
    whyTitle: { en: "A hospital Sitamarhi can rely on", hi: "सीतामढ़ी का भरोसेमंद अस्पताल" },
    doctorsEyebrow: { en: "Our doctors", hi: "हमारे डॉक्टर" },
    doctorsTitle: { en: "Experienced hands, caring hearts", hi: "अनुभवी हाथ, संवेदनशील दिल" },
    womenEyebrow: { en: "Maternity", hi: "प्रसूति" },
    womenTitle: { en: "Safe delivery, any hour of the day", hi: "सुरक्षित प्रसव, दिन हो या रात" },
    womenText: {
      en: "Labour room, operation theatre, anaesthesia and ICU — all ready 24 hours, so mother and baby are never more than a few steps from the care they need.",
      hi: "लेबर रूम, ऑपरेशन थिएटर, एनेस्थीसिया और आईसीयू — सब 24 घंटे तैयार, ताकि माँ और बच्चे को ज़रूरी इलाज बस कुछ कदम दूर मिले।",
    },
    surgeryEyebrow: { en: "Surgery & critical care", hi: "सर्जरी व क्रिटिकल केयर" },
    surgeryTitle: { en: "Smaller cuts. Safer surgery. Faster recovery.", hi: "छोटा चीरा। सुरक्षित ऑपरेशन। जल्दी आराम।" },
    surgeryText: {
      en: "Many operations no longer need a big cut. With laparoscopic (keyhole) surgery, in-house anaesthesia and an ICU with ventilator in the same building, surgery is safer and recovery is quicker.",
      hi: "अब कई ऑपरेशनों में बड़े चीरे की ज़रूरत नहीं होती। दूरबीन विधि से ऑपरेशन, अस्पताल में ही एनेस्थीसिया और उसी बिल्डिंग में वेंटिलेटर सहित आईसीयू से ऑपरेशन ज़्यादा सुरक्षित होता है और रिकवरी जल्दी।",
    },
    faqEyebrow: { en: "Questions", hi: "सवाल-जवाब" },
    faqTitle: { en: "Frequently asked", hi: "अक्सर पूछे जाने वाले सवाल" },
    visitEyebrow: { en: "Visit us", hi: "हमसे मिलें" },
    visitTitle: { en: "Find us at Shankar Chowk", hi: "शंकर चौक पर हमें खोजें" },
    ctaTitle: { en: "Need a doctor today?", hi: "आज ही डॉक्टर से मिलना है?" },
    ctaText: {
      en: "Book in a minute on WhatsApp, or call us — for emergencies, just come in.",
      hi: "व्हाट्सऐप पर एक मिनट में बुक करें या कॉल करें — इमरजेंसी में सीधे आएँ।",
    },
  },
  form: {
    title: { en: "Book an appointment", hi: "अपॉइंटमेंट बुक करें" },
    note: {
      en: "Your request reaches the hospital directly. Our team will call you to confirm the time.",
      hi: "आपका अनुरोध सीधे अस्पताल तक पहुँचेगा। हमारी टीम कॉल करके समय की पुष्टि करेगी।",
    },
    name: { en: "Patient name", hi: "मरीज़ का नाम" },
    phone: { en: "Mobile number", hi: "मोबाइल नंबर" },
    service: { en: "Department", hi: "विभाग" },
    servicePlaceholder: { en: "Select a department", hi: "विभाग चुनें" },
    date: { en: "Preferred date", hi: "पसंदीदा तारीख" },
    message: { en: "Problem / message (optional)", hi: "समस्या / संदेश (वैकल्पिक)" },
    submit: { en: "Book appointment", hi: "अपॉइंटमेंट बुक करें" },
    sending: { en: "Sending…", hi: "भेजा जा रहा है…" },
    sent: { en: "Request received. The hospital will call you shortly to confirm.", hi: "अनुरोध मिल गया। अस्पताल जल्द ही कॉल करके पुष्टि करेगा।" },
    failed: { en: "Could not send the request. Please call", hi: "अनुरोध नहीं भेजा जा सका। कृपया कॉल करें" },
    invalidPhone: { en: "Enter a valid 10-digit mobile number", hi: "सही 10 अंकों का मोबाइल नंबर डालें" },
  },
  footer: {
    about: {
      en: "A multi-speciality hospital in Dumra, Sitamarhi offering surgery, maternity, ICU, pathology and 24×7 emergency care under one roof.",
      hi: "डुमरा, सीतामढ़ी का मल्टी-स्पेशियलिटी अस्पताल — सर्जरी, प्रसूति, आईसीयू, पैथोलॉजी और 24×7 इमरजेंसी एक ही छत के नीचे।",
    },
    quick: { en: "Quick links", hi: "क्विक लिंक" },
    timings: { en: "Timings", hi: "समय" },
    reach: { en: "Reach us", hi: "संपर्क" },
    rights: { en: "All rights reserved.", hi: "सर्वाधिकार सुरक्षित।" },
  },
  pages: {
    aboutTitle: { en: "About the hospital", hi: "अस्पताल के बारे में" },
    aboutLead: {
      en: "SRK City Hospital & Research Center was built so that the people of Sitamarhi and nearby villages get complete treatment without travelling to a big city.",
      hi: "एसआरके सिटी हॉस्पिटल एंड रिसर्च सेंटर इसलिए बना ताकि सीतामढ़ी और आसपास के गाँवों के लोगों को बड़े शहर गए बिना पूरा इलाज मिल सके।",
    },
    aboutBody: {
      en: "Located at Shankar Chowk in Dumra, the hospital brings OPD, emergency, operation theatres, ICU with ventilator, maternity and pathology together in one building. Our doctors are trained at leading medical colleges of Bihar and beyond, and our staff work around the clock so that no patient is turned away at night.",
      hi: "डुमरा के शंकर चौक पर स्थित यह अस्पताल ओपीडी, इमरजेंसी, ऑपरेशन थिएटर, वेंटिलेटर सहित आईसीयू, प्रसूति और पैथोलॉजी को एक ही बिल्डिंग में लाता है। हमारे डॉक्टर बिहार और देश के प्रमुख मेडिकल कॉलेजों से प्रशिक्षित हैं, और हमारा स्टाफ़ दिन-रात काम करता है ताकि रात में भी कोई मरीज़ लौटाया न जाए।",
    },
    mission: { en: "Our promise", hi: "हमारा वादा" },
    missionText: {
      en: "Honest advice, clear costs, and the same care at 3 AM as at 11 AM.",
      hi: "ईमानदार सलाह, साफ़ खर्च, और रात 3 बजे भी वही देखभाल जो दिन में 11 बजे।",
    },
    servicesTitle: { en: "Our services", hi: "हमारी सेवाएँ" },
    servicesLead: {
      en: "From a simple check-up to major surgery and intensive care — here is everything we offer.",
      hi: "साधारण जाँच से लेकर बड़ी सर्जरी और गहन देखभाल तक — हमारी सभी सेवाएँ।",
    },
    doctorsTitle: { en: "Our doctors in Sitamarhi", hi: "सीतामढ़ी में हमारे डॉक्टर" },
    doctorsLead: {
      en: "Qualified specialists, available for consultation and emergencies.",
      hi: "योग्य विशेषज्ञ — परामर्श और इमरजेंसी के लिए उपलब्ध।",
    },
    facilitiesTitle: { en: "Facilities & infrastructure", hi: "सुविधाएँ एवं इन्फ्रास्ट्रक्चर" },
    facilitiesLead: {
      en: "OPD, emergency and ICU beds under one roof.",
      hi: "ओपीडी, इमरजेंसी और आईसीयू बेड एक ही छत के नीचे।",
    },
    contactTitle: { en: "Contact & appointments", hi: "संपर्क एवं अपॉइंटमेंट" },
    contactLead: {
      en: "Book a visit, ask a question or find your way to the hospital.",
      hi: "अपॉइंटमेंट लें, सवाल पूछें या अस्पताल का रास्ता देखें।",
    },
    whatWeOffer: { en: "What's included", hi: "क्या शामिल है" },
    weTreat: { en: "What we treat", hi: "किन समस्याओं का इलाज" },
    questions: { en: "Common questions", hi: "आम सवाल" },
    otherServices: { en: "Other services", hi: "अन्य सेवाएँ" },
    notFound: { en: "Page not found", hi: "पेज नहीं मिला" },
    backHome: { en: "Back to home", hi: "होम पर जाएँ" },
  },
} satisfies Record<string, unknown>;

export type { L };
