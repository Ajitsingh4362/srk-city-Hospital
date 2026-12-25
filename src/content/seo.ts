import { hospital, type L } from "./site";

const call = hospital.phones[0];
const emergency = hospital.emergencyPhone;

/**
 * What Google and WhatsApp show for each page: the blue title and the grey text under it.
 * Name the treatment and the town the way patients search for them, and claim nothing
 * that the page itself doesn't say. Titles get " | SRK City Hospital" added.
 */
export const pageSeo = {
  "": {
    title: { en: "SRK City Hospital Sitamarhi | 24×7 Emergency, Delivery, ICU", hi: "एसआरके सिटी हॉस्पिटल सीतामढ़ी | 24×7 इमरजेंसी, डिलीवरी" },
    description: {
      en: `SRK City Hospital, Shankar Chowk, Dumra, Sitamarhi. 24×7 emergency, normal and cesarean delivery, ICU, stone and laparoscopic surgery, pathology. Call ${call}.`,
      hi: `एसआरके सिटी हॉस्पिटल, शंकर चौक, डुमरा, सीतामढ़ी। 24×7 इमरजेंसी, नॉर्मल व सिजेरियन डिलीवरी, आईसीयू, पथरी व दूरबीन से ऑपरेशन। कॉल करें ${call}।`,
    },
  },
  "/about": {
    title: { en: "About Our Hospital in Dumra, Sitamarhi", hi: "डुमरा, सीतामढ़ी में हमारा अस्पताल" },
    description: {
      en: "OPD, emergency, operation theatres, ICU with ventilator, maternity and pathology in one building at Shankar Chowk, Dumra, for families of Sitamarhi and nearby villages.",
      hi: "शंकर चौक, डुमरा में एक ही बिल्डिंग में ओपीडी, इमरजेंसी, ऑपरेशन थिएटर, वेंटिलेटर सहित आईसीयू, प्रसूति और पैथोलॉजी: सीतामढ़ी और आसपास के गाँवों के लिए।",
    },
  },
  "/services": {
    title: { en: "Treatments & Surgery in Sitamarhi", hi: "सीतामढ़ी में इलाज और ऑपरेशन की सुविधाएँ" },
    description: {
      en: "Delivery, gallbladder and kidney stones, laparoscopic surgery, uterus surgery, ICU, emergency, pathology and dental care: every service at SRK City Hospital, Sitamarhi.",
      hi: "डिलीवरी, पित्त व किडनी की पथरी, दूरबीन से ऑपरेशन, बच्चेदानी का ऑपरेशन, आईसीयू, इमरजेंसी, पैथोलॉजी और दाँतों का इलाज: एसआरके सिटी हॉस्पिटल, सीतामढ़ी।",
    },
  },
  "/doctors": {
    title: { en: "Doctors in Sitamarhi: Physician, Surgeon, Dentist", hi: "सीतामढ़ी में डॉक्टर: फिजिशियन, सर्जन, दंत चिकित्सक" },
    description: {
      en: "Dr. Shiv Shankar Mahto (MBBS, DA PMCH), physician, surgeon and critical care, and Dr. Preeti Rajguru (BDS, MDS), dentist, at SRK City Hospital, Dumra, Sitamarhi.",
      hi: "डॉ. शिव शंकर महतो (MBBS, DA पीएमसीएच), फिजिशियन, सर्जन व क्रिटिकल केयर, और डॉ. प्रीति राजगुरु (BDS, MDS), दंत चिकित्सक। एसआरके सिटी हॉस्पिटल, डुमरा, सीतामढ़ी।",
    },
  },
  "/facilities": {
    title: { en: "ICU, Operation Theatre & Lab in Sitamarhi", hi: "आईसीयू, ऑपरेशन थिएटर और लैब, सीतामढ़ी" },
    description: {
      en: "Operation theatres, ICU with ventilator, labour room, laparoscopy, pathology lab, indoor admission and ambulance at SRK City Hospital, Shankar Chowk, Dumra.",
      hi: "ऑपरेशन थिएटर, वेंटिलेटर सहित आईसीयू, लेबर रूम, दूरबीन, पैथोलॉजी लैब, भर्ती और एम्बुलेंस: एसआरके सिटी हॉस्पिटल, शंकर चौक, डुमरा, सीतामढ़ी।",
    },
  },
  "/gallery": {
    title: { en: "Hospital Photos, Dumra, Sitamarhi", hi: "अस्पताल की तस्वीरें, डुमरा, सीतामढ़ी" },
    description: {
      en: "Real photos of SRK City Hospital at Shankar Chowk, Dumra, Sitamarhi: the building, main entrance and reception desk.",
      hi: "एसआरके सिटी हॉस्पिटल, शंकर चौक, डुमरा, सीतामढ़ी की असली तस्वीरें: अस्पताल भवन, मुख्य द्वार और रिसेप्शन।",
    },
  },
  "/contact": {
    title: { en: "Phone Number, Address & Appointment, Sitamarhi", hi: "फ़ोन नंबर, पता और अपॉइंटमेंट, सीतामढ़ी" },
    description: {
      en: `Call SRK City Hospital on ${call}, emergency ${emergency}, or book online. Shankar Chowk, Dumra, Sitamarhi. OPD Monday to Saturday, 10 AM to 6 PM.`,
      hi: `एसआरके सिटी हॉस्पिटल को कॉल करें ${call}, इमरजेंसी ${emergency}, या ऑनलाइन अपॉइंटमेंट लें। शंकर चौक, डुमरा, सीतामढ़ी। ओपीडी सोम से शनि, सुबह 10 से शाम 6।`,
    },
  },
  "/first-aid": {
    title: { en: "First Aid: Snake Bite, Burns, Accidents", hi: "प्राथमिक उपचार: साँप काटना, जलना, दुर्घटना" },
    description: {
      en: "What to do, and what not to do, before reaching a hospital: snake bite, burns, bleeding, heat stroke and chest pain. Simple steps from SRK City Hospital, Sitamarhi.",
      hi: "अस्पताल पहुँचने से पहले क्या करें और क्या न करें: साँप काटना, जलना, खून बहना, लू और सीने में दर्द। एसआरके सिटी हॉस्पिटल, सीतामढ़ी से आसान कदम।",
    },
  },
  "/services/maternity-delivery": {
    title: { en: "Normal & Cesarean Delivery in Sitamarhi, 24×7", hi: "सीतामढ़ी में नॉर्मल व सिजेरियन डिलीवरी, 24 घंटे" },
    description: {
      en: "24-hour labour room and operation theatre for normal and cesarean delivery in Sitamarhi, with pregnancy check-ups and care after birth. SRK City Hospital, Dumra.",
      hi: "सीतामढ़ी में 24 घंटे लेबर रूम और ऑपरेशन थिएटर: नॉर्मल व सिजेरियन डिलीवरी, गर्भावस्था जाँच और प्रसव के बाद देखभाल। एसआरके सिटी हॉस्पिटल, डुमरा।",
    },
  },
  "/services/laparoscopic-surgery": {
    title: { en: "Laparoscopic Surgery in Sitamarhi", hi: "सीतामढ़ी में दूरबीन से ऑपरेशन" },
    description: {
      en: "Keyhole (laparoscopic) surgery for gallbladder, appendix and hernia in Sitamarhi: small cuts, usually less pain and fewer days in hospital. SRK City Hospital, Dumra.",
      hi: "सीतामढ़ी में पित्त की थैली, अपेंडिक्स और हर्निया का दूरबीन (लेप्रोस्कोपिक) ऑपरेशन: छोटे चीरे, आमतौर पर कम दर्द और अस्पताल में कम दिन। एसआरके सिटी हॉस्पिटल।",
    },
  },
  "/services/gallbladder-stone": {
    title: { en: "Gallbladder Stone Surgery in Sitamarhi", hi: "सीतामढ़ी में पित्त की पथरी का ऑपरेशन" },
    description: {
      en: "Gallstone pain, vomiting or indigestion? Consultation, tests and laparoscopic gallbladder surgery in Sitamarhi at SRK City Hospital, Shankar Chowk, Dumra.",
      hi: "पित्त की थैली में पथरी, पेट के ऊपरी हिस्से में दर्द या उल्टी? सीतामढ़ी में परामर्श, जाँच और दूरबीन से ऑपरेशन। एसआरके सिटी हॉस्पिटल, शंकर चौक, डुमरा।",
    },
  },
  "/services/kidney-stone": {
    title: { en: "Kidney Stone Treatment in Sitamarhi", hi: "सीतामढ़ी में किडनी की पथरी का इलाज" },
    description: {
      en: "Back or side pain, or burning or blood in urine? Kidney stone treatment in Sitamarhi with medicine or machine-assisted removal, at SRK City Hospital, Dumra.",
      hi: "कमर या पेट के किनारे दर्द, पेशाब में जलन या खून? सीतामढ़ी में किडनी की पथरी का इलाज, दवा या मशीन द्वारा ऑपरेशन। एसआरके सिटी हॉस्पिटल, डुमरा।",
    },
  },
  "/services/hysterectomy": {
    title: { en: "Uterus Surgery (Hysterectomy) in Sitamarhi", hi: "सीतामढ़ी में बच्चेदानी का ऑपरेशन" },
    description: {
      en: "Treatment for fibroids, heavy bleeding and uterine prolapse in Sitamarhi. Every option is explained first, and surgery is planned only when it is needed.",
      hi: "सीतामढ़ी में फाइब्रॉइड, ज़्यादा ब्लीडिंग और बच्चेदानी खिसकने का इलाज। पहले हर विकल्प समझाया जाता है, ऑपरेशन तभी जब ज़रूरी हो। एसआरके सिटी हॉस्पिटल।",
    },
  },
  "/services/icu-ventilator": {
    title: { en: "ICU & Ventilator Hospital in Sitamarhi, 24×7", hi: "सीतामढ़ी में आईसीयू और वेंटिलेटर, 24×7" },
    description: {
      en: `ICU beds with monitoring and ventilator support in Sitamarhi, day and night, led by a critical care doctor. Call SRK City Hospital, Dumra: ${emergency}.`,
      hi: `सीतामढ़ी में मॉनिटरिंग और वेंटिलेटर सुविधा वाले आईसीयू बेड, दिन-रात, क्रिटिकल केयर डॉक्टर की देखरेख में। एसआरके सिटी हॉस्पिटल, डुमरा: ${emergency}।`,
    },
  },
  "/services/emergency-trauma": {
    title: { en: "24×7 Emergency Hospital in Sitamarhi", hi: "सीतामढ़ी में 24 घंटे इमरजेंसी अस्पताल" },
    description: {
      en: `Accident, injury or sudden illness in Sitamarhi? Emergency open 24 hours with operation theatre, ICU, lab and ambulance. No appointment needed. Call ${emergency}.`,
      hi: `सीतामढ़ी में दुर्घटना, चोट या अचानक बीमारी? इमरजेंसी 24 घंटे खुली, साथ में ऑपरेशन थिएटर, आईसीयू, लैब और एम्बुलेंस। सीधे आएँ या कॉल करें ${emergency}।`,
    },
  },
  "/services/general-surgery": {
    title: { en: "Hernia, Appendix & Major Surgery in Sitamarhi", hi: "सीतामढ़ी में हर्निया, अपेंडिक्स का ऑपरेशन" },
    description: {
      en: "Hernia, appendix and abdominal surgery in Sitamarhi, planned or emergency, with in-house anaesthesia, ICU and ward care. SRK City Hospital, Shankar Chowk, Dumra.",
      hi: "सीतामढ़ी में हर्निया, अपेंडिक्स और पेट का ऑपरेशन, योजनाबद्ध या इमरजेंसी, अस्पताल में ही एनेस्थीसिया, आईसीयू और वार्ड के साथ। एसआरके सिटी हॉस्पिटल, डुमरा।",
    },
  },
  "/services/pathology": {
    title: { en: "Pathology Lab & Blood Test in Sitamarhi", hi: "सीतामढ़ी में पैथोलॉजी लैब और खून की जाँच" },
    description: {
      en: "Blood, urine and pre-operative tests in the hospital's own pathology lab at Shankar Chowk, Dumra, Sitamarhi, so reports and treatment move faster.",
      hi: "खून, पेशाब और ऑपरेशन से पहले की जाँच अस्पताल की अपनी पैथोलॉजी लैब में, शंकर चौक, डुमरा, सीतामढ़ी। रिपोर्ट जल्दी, इलाज जल्दी।",
    },
  },
  "/services/health-checkup": {
    title: { en: "Full Body Health Check-up in Sitamarhi", hi: "सीतामढ़ी में पूरे शरीर की जाँच (हेल्थ चेकअप)" },
    description: {
      en: "Doctor consultation and essential blood tests in one visit, to catch diabetes, blood pressure and anaemia early. SRK City Hospital, Dumra, Sitamarhi.",
      hi: "एक ही बार में डॉक्टर से परामर्श और ज़रूरी खून की जाँच, ताकि शुगर, बीपी और खून की कमी जल्दी पकड़ में आए। एसआरके सिटी हॉस्पिटल, डुमरा, सीतामढ़ी।",
    },
  },
  "/services/general-medicine": {
    title: { en: "OPD & General Physician in Sitamarhi", hi: "सीतामढ़ी में ओपीडी और जनरल फिजिशियन" },
    description: {
      en: "Fever, infection, diabetes, BP and stomach problems. OPD Monday to Saturday, 10 AM to 6 PM, at SRK City Hospital, Shankar Chowk, Dumra, Sitamarhi. Book online.",
      hi: "बुखार, संक्रमण, शुगर, बीपी और पेट की समस्याएँ। ओपीडी सोमवार से शनिवार, सुबह 10 से शाम 6 बजे। एसआरके सिटी हॉस्पिटल, शंकर चौक, डुमरा, सीतामढ़ी।",
    },
  },
  "/services/dental-care": {
    title: { en: "Dentist in Sitamarhi: Root Canal, Braces", hi: "सीतामढ़ी में दाँतों के डॉक्टर: रूट कैनाल" },
    description: {
      en: "Root canal, tooth extraction, implants, crowns and braces by Dr. Preeti Rajguru (BDS, MDS) in Dumra, Sitamarhi. Free dental check-up every Tuesday.",
      hi: "रूट कैनाल, दाँत निकालना, इम्प्लांट, कैप और टेढ़े दाँतों के लिए तार: डॉ. प्रीति राजगुरु (BDS, MDS), डुमरा, सीतामढ़ी। हर मंगलवार निःशुल्क दाँत जाँच।",
    },
  },
  "/services/ambulance": {
    title: { en: "24×7 Ambulance Service in Sitamarhi", hi: "सीतामढ़ी में 24×7 एम्बुलेंस सेवा" },
    description: {
      en: `Need an ambulance in Sitamarhi? Call ${emergency}, day or night. SRK City Hospital's ambulance brings the patient straight to the emergency team in Dumra.`,
      hi: `सीतामढ़ी में एम्बुलेंस चाहिए? दिन या रात, कॉल करें ${emergency}। एसआरके सिटी हॉस्पिटल की एम्बुलेंस मरीज़ को सीधे डुमरा में इमरजेंसी टीम तक लाती है।`,
    },
  },
} satisfies Record<string, { title: L; description: L }>;

export type SeoPath = keyof typeof pageSeo;

/** Date the public pages last really changed (told to Google in the sitemap). Update it with the content. */
export const contentUpdated = "2026-12-26";
