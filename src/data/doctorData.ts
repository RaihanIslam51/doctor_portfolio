export interface Specialization {
  id: string;
  title: string;
  category: string;
  description: string;
  detailedPoints: string[];
  iconName: string;
  patientFocus: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  institution: string;
  location: string;
  type: 'experience' | 'education';
  description: string;
  highlights?: string[];
  badge?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  duration: string;
  format: 'In-Person' | 'Telehealth' | 'In-Person & Telehealth';
  fee: string;
  category: string;
  popular?: boolean;
}

export interface TestimonialItem {
  id: string;
  patientName: string;
  patientRole: string;
  treatment: string;
  rating: number;
  date: string;
  quote: string;
  verified: boolean;
}

export interface ClinicHours {
  day: string;
  hours: string;
  status: 'Open' | 'Limited' | 'Closed';
}

export interface DoctorProfile {
  name: string;
  title: string;
  subTitle: string;
  qualifications: string;
  experienceYears: number;
  totalPatientsCount: string;
  satisfactionRate: string;
  availabilityStatus: string;
  acceptingNewPatients: boolean;
  avatarUrl: string;
  clinicImage: string;
  shortBio: string;
  fullBio: string[];
  philosophy: {
    title: string;
    description: string;
    pillars: { title: string; desc: string; icon: string }[];
  };
  contact: {
    phone: string;
    emergencyPhone: string;
    email: string;
    clinicName: string;
    address: {
      street: string;
      building: string;
      cityStateZip: string;
      mapsEmbedUrl: string;
    };
    hours: ClinicHours[];
    socialLinks: {
      platform: string;
      url: string;
    }[];
  };
  specializations: Specialization[];
  timeline: ExperienceItem[];
  services: ServiceItem[];
  testimonials: TestimonialItem[];
  frequentlyAskedQuestions: { question: string; answer: string }[];
}

export const doctorData: DoctorProfile = {
  name: "Dr. Alexander Wright",
  title: "MBBS, MD (Cardiology), FCPS, FACC",
  subTitle: "Senior Consultant Cardiologist & Specialist Physician",
  qualifications: "MBBS (Dhaka Medical College), MD (Cardiology, NICVD), Fellow of the American College of Cardiology",
  experienceYears: 16,
  totalPatientsCount: "14,500+",
  satisfactionRate: "99.2%",
  availabilityStatus: "Accepting New Patients",
  acceptingNewPatients: true,
  avatarUrl: "/doctor-portrait.png",
  clinicImage: "/clinic-interior.png",
  shortBio: "Dedicated to comprehensive cardiovascular wellness, early preventive care, and advanced therapeutic interventions with over 16 years of clinical excellence in top-tier medical centers across Bangladesh and abroad.",
  fullBio: [
    "Dr. Alexander Wright is a board-certified Senior Consultant Cardiologist and Specialist Physician with extensive clinical training from Dhaka Medical College, National Institute of Cardiovascular Diseases (NICVD), and Harvard Medical School. He specializes in preventative cardiovascular medicine, advanced clinical diagnostics, and comprehensive treatment of complex heart conditions.",
    "Over his 16-year career in Bangladesh, Dr. Wright has championed evidence-based, compassionate care tailored to each patient's unique lifestyle and medical history. He regularly lectures at national and international cardiology summits and actively conducts clinical research on early detection of microvascular disease.",
    "Whether performing non-invasive diagnostic evaluations, managing metabolic cardiorenal conditions, or offering second opinions for complex cardiac cases, Dr. Wright places patient trust, clarity, and comfort at the heart of his practice."
  ],
  philosophy: {
    title: "Patient-Centered Precision Healthcare",
    description: "Healthcare is at its best when modern evidence-based diagnostic tools meet empathetic, personalized care.",
    pillars: [
      {
        title: "Prevention First",
        desc: "Identifying structural and metabolic cardiac risks long before symptoms manifest.",
        icon: "ShieldCheck"
      },
      {
        title: "Shared Decision Making",
        desc: "Empowering patients with clear explanations and personalized treatment options.",
        icon: "HeartPulse"
      },
      {
        title: "Advanced Technology",
        desc: "Utilizing modern high-precision diagnostic imaging and continuous remote cardiac monitoring.",
        icon: "Stethoscope"
      }
    ]
  },
  contact: {
    phone: "+880 1712-345678",
    emergencyPhone: "+880 1911-999000",
    email: "appointments@drwrightcardiology.com",
    clinicName: "Wright Cardiovascular & Specialty Care Center",
    address: {
      street: "House 42, Road 11, Block D, Dhanmondi",
      building: "Suite 502, Level 5, Heart & Specialty Care Tower",
      cityStateZip: "Dhaka - 1209, Bangladesh",
      mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.902442430137!2d90.3754128!3d23.7508696!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b33cffc3fb%3A0x4a826f4b7a69a032!2sDhanmondi%2C%20Dhaka%201205!5e0!3m2!1sen!2sbd!4v1700000000000!5m2!1sen!2sbd"
    },
    hours: [
      { day: "Saturday - Wednesday", hours: "09:00 AM - 08:00 PM", status: "Open" },
      { day: "Thursday", hours: "09:00 AM - 04:00 PM", status: "Open" },
      { day: "Friday", hours: "04:00 PM - 08:00 PM", status: "Limited" },
      { day: "Government Holidays", hours: "Emergency Call Only", status: "Closed" }
    ],
    socialLinks: [
      { platform: "LinkedIn", url: "https://linkedin.com" },
      { platform: "ResearchGate", url: "https://researchgate.net" },
      { platform: "Doximity", url: "https://doximity.com" }
    ]
  },
  specializations: [
    {
      id: "cardiology",
      title: "Consultant Cardiology",
      category: "Heart & Vascular",
      description: "Expert assessment and management of coronary artery disease, heart failure, arrhythmias, and hypertension.",
      detailedPoints: [
        "Comprehensive cardiac physical assessment",
        "ECG, Holter monitoring & Stress ECG analysis",
        "Arrhythmia & Palpitation evaluations",
        "Personalized risk reduction protocols"
      ],
      iconName: "HeartPulse",
      patientFocus: "Patients with chest discomfort, elevated blood pressure, or family history of heart disease."
    },
    {
      id: "internal-medicine",
      title: "Internal Medicine",
      category: "Primary & Complex Care",
      description: "Comprehensive adult medical evaluations, multi-system symptom investigation, and chronic condition management.",
      detailedPoints: [
        "Annual executive health checkups",
        "Multi-system symptom synthesis",
        "Polypharmacy review & optimization",
        "Hospital post-discharge care management"
      ],
      iconName: "Stethoscope",
      patientFocus: "Adults seeking thorough ongoing care or diagnosis for complex multisystem health concerns."
    },
    {
      id: "diabetes-management",
      title: "Diabetes & Cardio-Metabolic Care",
      category: "Metabolic Health",
      description: "Targeted strategies to optimize blood glucose levels while aggressively mitigating vascular complications.",
      detailedPoints: [
        "Continuous Glucose Monitoring (CGM) analysis",
        "Cardioprotective diabetes medication regimen",
        "Endothelial function assessment",
        "Dietary & lifestyle metabolic counseling"
      ],
      iconName: "Activity",
      patientFocus: "Individuals diagnosed with Type 2 diabetes, prediabetes, or metabolic syndrome."
    },
    {
      id: "preventive-care",
      title: "Preventive Cardiovascular Health",
      category: "Wellness & Prevention",
      description: "Advanced biomarker profiling, arterial calcium scoring review, and customized preventative protocols.",
      detailedPoints: [
        "Advanced Lipid Biomarker Profiling (ApoB, Lp(a))",
        "Coronary Calcium Score (CAC) interpretation",
        "Arterial stiffness & vascular age evaluation",
        "Fitness & endurance cardiac safety clearance"
      ],
      iconName: "ShieldCheck",
      patientFocus: "Proactive adults seeking to prevent cardiovascular events before clinical onset."
    },
    {
      id: "general-consultation",
      title: "General & Second Opinion Consults",
      category: "Diagnostic Care",
      description: "Detailed independent review of diagnostic findings, treatment plans, and medical reports for heart care.",
      detailedPoints: [
        "Independent review of angiograms & echocardiograms",
        "Evaluation of recommended surgical interventions",
        "Detailed report analysis & patient explanation",
        "Clear step-by-step action plan"
      ],
      iconName: "ClipboardCheck",
      patientFocus: "Patients seeking expert clarity prior to major cardiac procedures or medication changes."
    }
  ],
  timeline: [
    {
      id: "exp-1",
      period: "2018 - Present",
      role: "Senior Consultant Cardiologist & Clinical Director",
      institution: "Dhaka Heart & Vascular Specialty Center",
      location: "Dhaka, Bangladesh",
      type: "experience",
      description: "Lead consultant for outpatient cardiovascular programs, overseeing complex diagnostic clinics and non-invasive imaging services.",
      highlights: [
        "Managed over 14,000 patient cases with 99.2% satisfaction",
        "Pioneered rapid-access chest pain diagnostic pathway",
        "Recipient of Excellence in Patient Care Award"
      ],
      badge: "Current Leadership Role"
    },
    {
      id: "exp-2",
      period: "2013 - 2018",
      role: "Associate Professor & Senior Consultant",
      institution: "National Institute of Cardiovascular Diseases (NICVD)",
      location: "Dhaka, Bangladesh",
      type: "experience",
      description: "Provided consultative cardiology care, trained cardiology fellows, and served on the clinical quality improvement board.",
      highlights: [
        "Director of Preventive Cardiology Research Clinic",
        "Authored 14 peer-reviewed journal publications"
      ]
    },
    {
      id: "edu-1",
      period: "2010 - 2013",
      role: "FCPS in Cardiology & Visiting Fellowship",
      institution: "BCPS Bangladesh & Harvard Medical School",
      location: "Dhaka, Bangladesh / Boston, USA",
      type: "education",
      description: "Completed specialized clinical fellowship in advanced non-invasive cardiac imaging and consultative cardiology.",
      badge: "Fellowship"
    },
    {
      id: "edu-2",
      period: "2007 - 2010",
      role: "MD in Clinical Cardiology",
      institution: "National Institute of Cardiovascular Diseases (NICVD)",
      location: "Dhaka, Bangladesh",
      type: "education",
      description: "Intensive clinical training across acute medical units, CCU, and outpatient diagnostic clinics.",
      badge: "Post Graduation"
    },
    {
      id: "edu-3",
      period: "2001 - 2006",
      role: "Bachelor of Medicine, Bachelor of Surgery (MBBS)",
      institution: "Dhaka Medical College (DMC)",
      location: "Dhaka, Bangladesh",
      type: "education",
      description: "Graduated with Distinction in Internal Medicine; recipient of Academic Honors.",
      badge: "Medical Degree"
    }
  ],
  services: [
    {
      id: "comprehensive-cardiac-eval",
      title: "Comprehensive Cardiac Evaluation",
      shortDescription: "In-depth clinical examination, 12-lead ECG analysis, blood pressure mapping, and risk stratification.",
      fullDescription: "A thorough 45-minute clinical assessment including complete physical exam, 12-lead electrocardiogram (ECG), lipid panel review, baseline risk scoring, and a personalized 1-year cardiovascular management strategy.",
      duration: "45 mins",
      format: "In-Person",
      fee: "৳ 2,500",
      category: "Diagnostic & Clinical",
      popular: true
    },
    {
      id: "preventive-cardio-check",
      title: "Preventive Heart & Vascular Checkup",
      shortDescription: "Early identification of arterial plaque, cholesterol subfractions, and microvascular risks.",
      fullDescription: "Designed for proactive health management. Includes ApoB/Lp(a) lipid profile review, arterial stiffness screening, lifestyle optimization plan, and referral for coronary calcium scoring if indicated.",
      duration: "40 mins",
      format: "In-Person & Telehealth",
      fee: "৳ 2,200",
      category: "Prevention",
      popular: true
    },
    {
      id: "hypertension-management",
      title: "Hypertension & Lipid Optimization",
      shortDescription: "Targeted control for resistant high blood pressure and complex cholesterol disorders.",
      fullDescription: "Specialized focus on hard-to-treat high blood pressure and high cholesterol. Includes secondary hypertension screening, medication rationalization, and home blood pressure monitoring guidance.",
      duration: "30 mins",
      format: "In-Person & Telehealth",
      fee: "৳ 1,800",
      category: "Chronic Management"
    },
    {
      id: "cardiac-second-opinion",
      title: "Expert Cardiac Second Opinion",
      shortDescription: "Detailed independent review of angiograms, diagnostic tests, or proposed surgical procedures.",
      fullDescription: "Comprehensive 45-minute consultation to review existing medical files, angiograms, stress tests, or surgical recommendations. Receives a clear written summary with recommendations.",
      duration: "45 mins",
      format: "In-Person & Telehealth",
      fee: "৳ 2,800",
      category: "Consultation",
      popular: true
    },
    {
      id: "diabetic-heart-consult",
      title: "Cardio-Metabolic & Diabetes Care",
      shortDescription: "Specialized care for patients with diabetes to prevent microvascular and macrovascular complications.",
      fullDescription: "Joint focus on blood sugar stabilization and heart protection using modern cardioprotective diabetes therapies (SGLT2 inhibitors, GLP-1 agonists) alongside regular vascular checkups.",
      duration: "35 mins",
      format: "In-Person & Telehealth",
      fee: "৳ 2,100",
      category: "Metabolic Care"
    },
    {
      id: "telehealth-followup",
      title: "Virtual Telehealth Follow-up",
      shortDescription: "Convenient high-definition video checkup for existing patients to review labs and adjust medications.",
      fullDescription: "Secure HD video consultation for ongoing symptom review, lab result discussion, and prescription refills without clinic travel.",
      duration: "20 mins",
      format: "Telehealth",
      fee: "৳ 1,300",
      category: "Virtual Care"
    }
  ],
  testimonials: [
    {
      id: "t-1",
      patientName: "Tariq Rahman",
      patientRole: "Corporate Executive",
      treatment: "Preventive Cardiology & Hypertension",
      rating: 5,
      date: "2 weeks ago",
      quote: "Dr. Wright is unmatched in thoroughness. He didn't just prescribe blood pressure medicine — he ran targeted tests that identified the exact root cause. Within three months, my pressure was fully stabilized.",
      verified: true
    },
    {
      id: "t-2",
      patientName: "Nusrat Jahan",
      patientRole: "Architect",
      treatment: "Cardiac Evaluation & Second Opinion",
      rating: 5,
      date: "1 month ago",
      quote: "I came to Dr. Wright for a second opinion regarding a recommended invasive procedure. He meticulously explained the imaging results and helped me choose a conservative medical treatment that completely resolved my symptoms.",
      verified: true
    },
    {
      id: "t-3",
      patientName: "Dr. Mahbub Hasan",
      patientRole: "Consultant Physician (Peer Review)",
      treatment: "Executive Health Assessment",
      rating: 5,
      date: "2 months ago",
      quote: "As a fellow physician, I am extremely selective with my medical care. Dr. Wright’s clinical acumen, reliance on modern diagnostic evidence, and bedside manner represent the highest standard of medicine.",
      verified: true
    },
    {
      id: "t-4",
      patientName: "Farhana Chowdhury",
      patientRole: "Software Engineer",
      treatment: "Preventive Vascular Screening",
      rating: 5,
      date: "3 months ago",
      quote: "The appointment booking process was seamless, the clinic ambiance is so calm and clean, and Dr. Wright spent a full 45 minutes walking me through my cardiac stress test results. Highest recommendation!",
      verified: true
    }
  ],
  frequentlyAskedQuestions: [
    {
      question: "Do I need a referral from a primary physician to book?",
      answer: "No referral is required for self-pay or most major health plans. You can directly book an appointment online or via phone."
    },
    {
      question: "What should I bring to my first appointment?",
      answer: "Please bring a valid photo ID, a list of current medications and dosages, and copies of any recent medical records, ECGs, or lab reports from the past 12 months."
    },
    {
      question: "Are telehealth consultations available for patients outside Dhaka?",
      answer: "Yes, we offer secure HD video consultations for patients across Bangladesh and internationally."
    },
    {
      question: "How quickly can I get an urgent consultation?",
      answer: "We reserve daily priority slots for urgent cardiac symptoms or acute concerns. For immediate life-threatening emergencies, please visit the nearest Emergency Department immediately."
    }
  ]
};
