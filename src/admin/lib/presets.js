// Quick-pick lists used across the admin panel and patient portal, per kind of
// clinic (tenants.kind). A dental clinic gets the dental lists; a hospital the
// general / surgical / maternity ones. Add a new kind here when a new type of
// clinic joins the platform.
import { clinicKind } from './tenantStore'

const COMMON = {
  bloodGroups: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
  avatarColors: ['#2457b0', '#c75c0e', '#1e6f6a', '#4a3d8f', '#8f3d3d', '#3d6b8f', '#6b8f3d'],
  quickDosages: ['250mg', '500mg', '625mg', '650mg', '1 tab', '1 cap', '5ml', '10ml'],
  dosages: ['250mg', '500mg', '650mg', '1 tab', '1 cap', '5ml', '10ml', 'Other'],
  quickFrequencies: [
    { label: 'OD', value: 'Once daily' },
    { label: '1-0-1 (BD)', value: 'Twice daily (1-0-1)' },
    { label: '1-1-1 (TDS)', value: 'Thrice daily (1-1-1)' },
    { label: '4x/day', value: '4 times daily' },
    { label: 'SOS', value: 'SOS (as needed)' },
    { label: 'HS (Bedtime)', value: 'Bedtime only' },
  ],
  frequencies: ['Once daily', 'Twice daily (1-0-1)', 'Thrice daily (1-1-1)', '4 times daily', 'SOS (as needed)', 'Bedtime only'],
  timings: ['After food', 'Before food', 'Anytime'],
  quickDurations: ['3 days', '5 days', '7 days', '10 days', '15 days', '1 month'],
  followUps: ['3 days', '1 week', '2 weeks', '4 weeks', '3 months', '6 months'],
  timeSlots: ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'],
  faqCategories: ['General', 'Treatments', 'Appointments', 'Emergency', 'Billing & Insurance', 'Other'],
  consultationTypes: ['in-person', 'video-call', 'phone-call', 'whatsapp'],
}

const DENTAL = {
  emoji: '🦷',
  patientTags: ['Root Canal', 'Orthodontics', 'Implant', 'Cosmetic', 'Pediatric', 'VIP', 'Follow-up Due'],
  departments: ['Dental'],
  medicines: [
    'Amoxicillin', 'Amoxicillin + Clavulanate (Augmentin)', 'Metronidazole', 'Azithromycin', 'Clindamycin',
    'Ibuprofen', 'Diclofenac', 'Aceclofenac + Paracetamol', 'Paracetamol', 'Ketorolac',
    'Chlorhexidine Mouthwash', 'Betadine Mouthwash', 'Hydrogen Peroxide Rinse',
    'Pantoprazole', 'Vitamin C Tablet', 'Calcium + Vitamin D3', 'Sensodent-K Toothpaste',
    'Clove Oil (Topical)', 'Lignocaine Gel (Topical)', 'Tranexamic Acid',
  ],
  conditionTemplates: {
    'Root Canal': {
      complaint: 'Severe, throbbing tooth pain, worse at night; sensitivity to hot and cold.',
      observations: 'Deep caries extending to pulp; tooth tender on percussion. X-ray advised.',
    },
    Orthodontics: {
      complaint: 'Crooked / crowded teeth; concerned about bite alignment.',
      observations: 'Malocclusion noted; crowding in upper/lower arch. Orthodontic assessment recommended.',
    },
    Implant: {
      complaint: 'Missing tooth; wants a permanent replacement option.',
      observations: 'Edentulous space noted; bone support to be confirmed via X-ray/CBCT before implant planning.',
    },
    Cosmetic: {
      complaint: 'Unhappy with tooth colour/shape; wants a brighter, more even smile.',
      observations: 'Mild discolouration/staining noted; discussed whitening and veneer/bonding options.',
    },
    Pediatric: {
      complaint: 'Child complains of tooth pain; parent concerned about cavity in milk tooth.',
      observations: 'Carious lesion noted in deciduous tooth; child cooperative during examination.',
    },
  },
  complaintPhrases: ['Tooth pain', 'Sensitivity to hot/cold', 'Swelling in gums', 'Bleeding gums', 'Bad breath', 'Broken tooth', 'Loose tooth', 'Pain while chewing'],
  observationPhrases: ['Visible cavity', 'Gum inflammation', 'Plaque/tartar buildup', 'Tooth mobility', 'X-ray advised', 'Referred for extraction', 'Healing well', 'No abnormality detected'],
  rxCategories: ['Antibiotic', 'Painkiller', 'Mouthwash/Antiseptic', 'Post-Extraction', 'Post-RCT', 'Pediatric', 'General'],
  rxTags: ['Root Canal', 'Cavity', 'Gum Disease', 'Tooth Pain', 'Orthodontics', 'Implant', 'Cosmetic', 'Whitening', 'Pediatric', 'Emergency', 'Extraction', 'Sensitivity', 'Wisdom Tooth', 'Bad Breath', 'Bleeding Gums', 'Bruxism', 'Post-Surgery', 'Denture', 'Braces', 'Follow-up'],
  services: [
    'General Consultation', 'Follow-up Visit', 'Root Canal Treatment (RCT)', 'Cosmetic Dentistry / Smile Makeover',
    'Dental Implants', 'Orthodontics (Braces)', 'Pediatric Dentistry', 'Emergency Dental Care',
    'Teeth Cleaning & General Check-up',
  ],
  testimonialPrograms: [
    'Root Canal Treatment', 'Cosmetic Dentistry / Smile Makeover', 'Dental Implant', 'Orthodontics (Braces)',
    'Pediatric Dentistry', 'Emergency Dental Care', 'General Consultation', 'Other',
  ],
  pdfServices: ['Dental Implant', 'Root Canal', 'Crowns & Bridges', 'Cosmetic Dentistry', 'Braces & Aligners',
    'Teeth Whitening', 'Scaling & Polishing', 'Pediatric Dentistry', 'Oral Surgery'],
  pdfAdvice: [
    'After extraction: keep the gauze pressed for 30-45 minutes. No rinsing, spitting or drinking with a straw for 24 hours.',
    'Do not eat for 2 hours; then take soft, cool or normal food. Avoid hot, spicy food, smoking and alcohol for 48 hours.',
    'Root canal: do not eat for 1-2 hours (until the numbness wears off) and do not chew hard food with the treated tooth.',
    'Take medicines on time. Contact us at once if there is heavy bleeding, severe pain or swelling.',
  ],
  pdfFooterMid: ['STERILIZED INSTRUMENTS', 'Digital X-Ray · Safe & Hygienic'],
  pdfTagline: 'PAIN-FREE DENTAL CARE  |  DENTAL IMPLANTS  |  FAMILY DENTISTRY  |  COSMETIC DENTISTRY',
}

const HOSPITAL = {
  emoji: '🩺',
  patientTags: ['Maternity', 'Surgery', 'Post-Op', 'ICU', 'Diabetes', 'Hypertension', 'Dental', 'VIP', 'Follow-up Due'],
  departments: [
    'General Medicine', 'General Surgery', 'Laparoscopic Surgery', 'Obstetrics & Gynaecology', 'Urology',
    'Emergency & Trauma', 'ICU', 'Anaesthesia', 'Pathology', 'Dental',
  ],
  medicines: [
    'Paracetamol 650', 'Ibuprofen', 'Aceclofenac + Paracetamol', 'Diclofenac', 'Tramadol',
    'Amoxicillin + Clavulanate', 'Azithromycin', 'Cefixime', 'Ceftriaxone Inj.', 'Ciprofloxacin', 'Metronidazole', 'Doxycycline',
    'Pantoprazole', 'Ondansetron', 'Domperidone', 'Drotaverine', 'Loperamide', 'ORS',
    'Cetirizine', 'Levocetirizine + Montelukast', 'Ambroxol Syrup',
    'Amlodipine', 'Telmisartan', 'Metformin', 'Glimepiride', 'Atorvastatin',
    'Iron + Folic Acid', 'Calcium + Vitamin D3', 'Multivitamin', 'Vitamin B12',
    'Tamsulosin', 'Potassium Citrate Syrup', 'Tranexamic Acid', 'Progesterone',
  ],
  conditionTemplates: {
    Fever: {
      complaint: 'Fever with body ache and weakness for 3 days.',
      observations: 'Temp 101°F; throat mildly congested; chest clear. CBC, malaria and typhoid tests advised.',
    },
    Pregnancy: {
      complaint: 'Routine antenatal check-up.',
      observations: 'BP normal; fundal height corresponds to gestational age; FHS present. USG and routine ANC tests advised.',
    },
    Gallstone: {
      complaint: 'Pain in right upper abdomen after fatty meals; nausea.',
      observations: 'Tenderness in right hypochondrium. USG whole abdomen advised; laparoscopic cholecystectomy discussed.',
    },
    'Kidney Stone': {
      complaint: 'Severe colicky flank pain radiating to groin; burning urination.',
      observations: 'Renal angle tenderness. USG KUB and urine routine advised.',
    },
    Hernia: {
      complaint: 'Swelling in the groin that increases on coughing / standing.',
      observations: 'Reducible inguinal swelling with cough impulse. Surgical repair advised.',
    },
    'BP / Sugar': {
      complaint: 'Follow-up for blood pressure and blood sugar.',
      observations: 'BP and sugar recorded; medicines reviewed. Diet and exercise advised; HbA1c / lipid profile due.',
    },
    Injury: {
      complaint: 'Injury after road accident / fall.',
      observations: 'Wound cleaned and dressed; X-ray advised to rule out fracture. Tetanus toxoid given.',
    },
  },
  complaintPhrases: ['Fever', 'Headache', 'Cough / cold', 'Abdominal pain', 'Vomiting', 'Loose motions', 'Burning urination', 'Back pain', 'Chest pain', 'Breathlessness', 'Weakness', 'Swelling', 'Bleeding P/V', 'Injury'],
  observationPhrases: ['Vitals stable', 'Afebrile', 'Chest clear', 'Abdomen soft, non-tender', 'Tenderness present', 'BP high', 'Sugar high', 'Wound healing well', 'Stitches removed', 'USG advised', 'Blood tests advised', 'X-ray advised', 'Admission advised', 'Referred to specialist'],
  rxCategories: ['Antibiotic', 'Painkiller', 'Fever', 'Gastric', 'Post-Operative', 'Antenatal', 'BP / Diabetes', 'Pediatric', 'General'],
  rxTags: ['Fever', 'Infection', 'Pain', 'Gastritis', 'Diarrhoea', 'UTI', 'Kidney Stone', 'Gallstone', 'Hernia', 'Post-Surgery', 'C-Section', 'Normal Delivery', 'Pregnancy', 'Anaemia', 'Hypertension', 'Diabetes', 'Asthma', 'Allergy', 'Injury', 'Dental', 'Follow-up'],
  services: [
    'General Consultation (OPD)', 'Follow-up Visit', 'Pregnancy & Delivery', 'Laparoscopic Surgery',
    'Gallbladder Stone', 'Kidney Stone', 'Uterus (Hysterectomy)', 'General Surgery',
    'Emergency & Trauma', 'ICU', 'Pathology / Blood Tests', 'Health Check-up', 'Dental Care',
  ],
  testimonialPrograms: [
    'Normal / Cesarean Delivery', 'Laparoscopic Surgery', 'Gallbladder Stone Surgery', 'Kidney Stone Treatment',
    'Hysterectomy', 'ICU & Critical Care', 'Emergency & Trauma', 'General Medicine (OPD)', 'Dental Care', 'Other',
  ],
  pdfServices: ['24x7 Emergency', 'ICU & Ventilator', 'Normal & C-Section Delivery', 'Laparoscopic Surgery',
    'Stone Surgery', 'General Surgery', 'Pathology Lab', 'Health Check-up', 'Ambulance'],
  pdfAdvice: [
    'Take medicines exactly as prescribed and complete the full course of antibiotics.',
    'After surgery: keep the wound clean and dry; do not lift heavy weights until the doctor allows.',
    'Drink plenty of water; eat light, home-cooked food. Avoid smoking and alcohol.',
    'Come back at once if there is high fever, bleeding, severe pain, vomiting or breathlessness.',
  ],
  pdfFooterMid: ['24x7 EMERGENCY', 'ICU · Pathology · Ambulance'],
  pdfTagline: '24x7 EMERGENCY  |  ICU  |  MATERNITY  |  LAPAROSCOPIC SURGERY  |  PATHOLOGY',
}

const BY_KIND = { dental: DENTAL, hospital: HOSPITAL, clinic: HOSPITAL }

export function presets(kind = clinicKind()) {
  return { ...COMMON, ...(BY_KIND[kind] || HOSPITAL) }
}
