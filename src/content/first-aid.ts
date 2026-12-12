import type { L } from "./site";

/**
 * Basic first-aid guidance (standard public advice). Every item ends by sending the
 * patient to hospital; nothing here replaces a doctor. Have the hospital's doctors
 * review this text before launch.
 */
export type FirstAid = { slug: string; title: L; signs: L; do: L[]; dont: L[] };

export const firstAid: FirstAid[] = [
  {
    slug: "snake-bite",
    title: { en: "Snake bite", hi: "साँप का काटना" },
    signs: { en: "Fang marks, pain, swelling, drowsiness or trouble breathing.", hi: "दाँत के निशान, दर्द, सूजन, नींद आना या साँस लेने में तकलीफ़।" },
    do: [
      { en: "Keep the person calm and still — movement spreads venom.", hi: "मरीज़ को शांत और स्थिर रखें — हिलने-डुलने से ज़हर फैलता है।" },
      { en: "Keep the bitten limb still, like a splint, at heart level.", hi: "काटे गए अंग को सीधा और स्थिर रखें, दिल की ऊँचाई पर।" },
      { en: "Remove rings, watches and tight clothing near the bite.", hi: "अँगूठी, घड़ी और तंग कपड़े हटा दें।" },
      { en: "Bring the patient to hospital immediately.", hi: "तुरंत अस्पताल लाएँ।" },
    ],
    dont: [
      { en: "Do not cut, suck or burn the wound.", hi: "घाव को न काटें, न चूसें, न जलाएँ।" },
      { en: "Do not tie a tight tourniquet.", hi: "कसकर रस्सी या पट्टी न बाँधें।" },
      { en: "Do not waste time with jhaad-phoonk or home remedies.", hi: "झाड़-फूँक या घरेलू नुस्ख़ों में समय न गँवाएँ।" },
    ],
  },
  {
    slug: "burns",
    title: { en: "Burns", hi: "जलना" },
    signs: { en: "Red, painful or blistered skin after fire, hot liquid or electricity.", hi: "आग, गर्म पानी या बिजली से त्वचा लाल होना, दर्द या फफोले।" },
    do: [
      { en: "Cool the burn under clean running water for 20 minutes.", hi: "जले हिस्से को 20 मिनट तक साफ़ बहते पानी में रखें।" },
      { en: "Remove jewellery and loose clothing, unless stuck to the skin.", hi: "गहने और ढीले कपड़े हटा दें, अगर त्वचा से चिपके न हों।" },
      { en: "Cover loosely with clean cling film or a clean cloth.", hi: "साफ़ कपड़े से हल्का ढक दें।" },
      { en: "Come to hospital for large, deep, face or electrical burns.", hi: "बड़ा, गहरा, चेहरे पर या बिजली से जलने पर अस्पताल आएँ।" },
    ],
    dont: [
      { en: "Do not apply ice, toothpaste, oil or butter.", hi: "बर्फ़, टूथपेस्ट, तेल या घी न लगाएँ।" },
      { en: "Do not burst blisters.", hi: "फफोले न फोड़ें।" },
    ],
  },
  {
    slug: "bleeding",
    title: { en: "Accident & bleeding", hi: "दुर्घटना व खून बहना" },
    signs: { en: "Wounds, heavy bleeding, possible broken bones after a fall or accident.", hi: "गिरने या दुर्घटना के बाद घाव, ज़्यादा खून बहना, हड्डी टूटने की आशंका।" },
    do: [
      { en: "Press firmly on the wound with a clean cloth and keep pressing.", hi: "साफ़ कपड़े से घाव को कसकर दबाएँ और दबाए रखें।" },
      { en: "If the neck or back may be hurt, do not move the person unless in danger.", hi: "गर्दन या कमर में चोट की आशंका हो तो मरीज़ को न हिलाएँ, जब तक ख़तरा न हो।" },
      { en: "Keep a suspected broken limb still.", hi: "टूटी हड्डी वाले अंग को स्थिर रखें।" },
      { en: "Call the hospital and bring the patient in.", hi: "अस्पताल को कॉल करें और मरीज़ को लाएँ।" },
    ],
    dont: [
      { en: "Do not remove objects stuck deep in a wound.", hi: "घाव में गहरी धँसी चीज़ को न निकालें।" },
      { en: "Do not give food or drink if surgery may be needed.", hi: "ऑपरेशन की ज़रूरत हो सकती है, इसलिए खाना-पानी न दें।" },
    ],
  },
  {
    slug: "heatstroke",
    title: { en: "Heat stroke (loo)", hi: "लू लगना" },
    signs: { en: "Very hot skin, headache, confusion, vomiting or fainting in summer heat.", hi: "गर्मी में शरीर बहुत गर्म, सिरदर्द, उलझन, उल्टी या बेहोशी।" },
    do: [
      { en: "Move the person to shade or a cool room.", hi: "मरीज़ को छाँव या ठंडे कमरे में ले जाएँ।" },
      { en: "Loosen clothes; cool the body with wet cloths and a fan.", hi: "कपड़े ढीले करें; गीले कपड़े और पंखे से शरीर ठंडा करें।" },
      { en: "If fully awake, give sips of water or ORS.", hi: "पूरी तरह होश में हों तो घूँट-घूँट पानी या ओआरएस दें।" },
      { en: "Bring to hospital if confused, fainting or not improving.", hi: "उलझन, बेहोशी या सुधार न होने पर अस्पताल लाएँ।" },
    ],
    dont: [
      { en: "Do not give water to an unconscious person.", hi: "बेहोश व्यक्ति को पानी न पिलाएँ।" },
    ],
  },
  {
    slug: "heart-attack",
    title: { en: "Chest pain / heart attack", hi: "सीने में दर्द / दिल का दौरा" },
    signs: { en: "Chest pressure or pain spreading to arm, jaw or back; sweating; breathlessness.", hi: "सीने में दबाव या दर्द जो बाँह, जबड़े या पीठ तक जाए; पसीना; साँस फूलना।" },
    do: [
      { en: "Call us at once — every minute matters.", hi: "तुरंत कॉल करें — हर मिनट क़ीमती है।" },
      { en: "Sit the person down, resting, and loosen tight clothing.", hi: "मरीज़ को आराम से बिठाएँ और तंग कपड़े ढीले करें।" },
      { en: "Stay with them and keep them calm until help arrives.", hi: "मदद आने तक साथ रहें और शांत रखें।" },
    ],
    dont: [
      { en: "Do not let the person walk or exert themselves.", hi: "मरीज़ को चलने या मेहनत करने न दें।" },
      { en: "Do not wait to see if the pain goes away.", hi: "दर्द अपने-आप ठीक होने का इंतज़ार न करें।" },
    ],
  },
];
