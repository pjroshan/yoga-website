import { photos } from "@/lib/data/images";

export type Condition = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  approach: string[];
  relatedServices: string[];
  illustration: string;
};

export const conditions: Condition[] = [
  {
    slug: "back-pain",
    title: "Back Pain",
    summary: "Gentle therapeutic yoga and posture work for lasting relief.",
    description:
      "Chronic and episodic back pain is addressed through mobility, core awareness, breathwork, and Ayurvedic lifestyle support tailored to your needs.",
    approach: [
      "Gentle spinal mobility practices",
      "Core and posture strengthening",
      "Breath-led tension release",
      "Daily ergonomic guidance",
    ],
    relatedServices: ["therapeutic-yoga", "ayurveda-consultation", "sound-healing"],
    illustration: photos.conditions.back,
  },
  {
    slug: "neck-pain",
    title: "Neck Pain",
    summary: "Release tension from desk work, stress, and poor posture.",
    description:
      "Neck and shoulder tension respond well to mindful stretching, restorative practices, and stress-regulation techniques taught in session.",
    approach: [
      "Cervical mobility sequences",
      "Shoulder and jaw release",
      "Stress-reduction breathing",
      "Workstation posture tips",
    ],
    relatedServices: ["therapeutic-yoga", "meditation", "reiki-healing"],
    illustration: photos.conditions.neck,
  },
  {
    slug: "pcos",
    title: "PCOS",
    summary: "Holistic support for hormonal balance and wellbeing.",
    description:
      "Supportive yoga, stress management, and Ayurvedic lifestyle guidance to help manage PCOS symptoms and improve overall hormonal health.",
    approach: [
      "Hormone-supportive yoga flows",
      "Stress and cortisol regulation",
      "Ayurvedic diet suggestions",
      "Consistent lifestyle routines",
    ],
    relatedServices: ["ayurveda-consultation", "therapeutic-yoga", "lifestyle-coaching"],
    illustration: photos.conditions.pcos,
  },
  {
    slug: "hormonal-imbalance",
    title: "Hormonal Imbalance",
    summary: "Restore rhythm through yoga, rest, and Ayurvedic care.",
    description:
      "Hormonal health is approached through nervous system regulation, restorative yoga, sleep hygiene, and constitution-based Ayurvedic recommendations.",
    approach: [
      "Restorative and yin practices",
      "Sleep and circadian support",
      "Mindful nutrition habits",
      "Personalized Ayurvedic advice",
    ],
    relatedServices: ["ayurveda-consultation", "meditation", "therapeutic-yoga"],
    illustration: photos.conditions.hormonal,
  },
  {
    slug: "diabetes",
    title: "Diabetes",
    summary: "Mindful movement and lifestyle support for metabolic health.",
    description:
      "Therapeutic yoga and lifestyle coaching can complement medical care by supporting activity levels, stress reduction, and healthier daily routines.",
    approach: [
      "Safe metabolic yoga routines",
      "Breathwork for stress control",
      "Routine and meal timing support",
      "Sustainable activity habits",
    ],
    relatedServices: ["therapeutic-yoga", "lifestyle-coaching", "ayurveda-consultation"],
    illustration: photos.conditions.diabetes,
  },
  {
    slug: "obesity",
    title: "Obesity",
    summary: "Compassionate, sustainable weight and wellness guidance.",
    description:
      "Programs focus on joyful movement, mindful eating awareness, stress support, and Ayurvedic lifestyle practices rather than restrictive extremes.",
    approach: [
      "Progressive movement plans",
      "Mindful eating education",
      "Stress and sleep support",
      "Long-term habit coaching",
    ],
    relatedServices: ["weight-loss-programs", "lifestyle-coaching", "therapeutic-yoga"],
    illustration: photos.conditions.obesity,
  },
  {
    slug: "stress",
    title: "Stress",
    summary: "Reset the nervous system with breath, yoga, and sound.",
    description:
      "Chronic stress is addressed through breathwork, meditation, restorative yoga, and optional sound healing for deep nervous system recovery.",
    approach: [
      "Breath-led grounding practices",
      "Restorative yoga sequences",
      "Guided meditation",
      "Sound healing immersion",
    ],
    relatedServices: ["meditation", "sound-healing", "therapeutic-yoga"],
    illustration: photos.conditions.stress,
  },
  {
    slug: "anxiety",
    title: "Anxiety",
    summary: "Gentle tools for calm, presence, and emotional safety.",
    description:
      "Anxiety support includes paced breathing, grounding meditation, Reiki, and carefully sequenced yoga that settles rather than overstimulates.",
    approach: [
      "Calming breath practices",
      "Grounding meditation",
      "Gentle somatic yoga",
      "Optional Reiki support",
    ],
    relatedServices: ["meditation", "reiki-healing", "therapeutic-yoga"],
    illustration: photos.conditions.anxiety,
  },
  {
    slug: "poor-sleep",
    title: "Poor Sleep",
    summary: "Restore restful sleep with evening rituals and relaxation.",
    description:
      "Improve sleep quality through evening yoga, progressive relaxation, Ayurvedic night routines, and sound-based nervous system calming.",
    approach: [
      "Evening wind-down sequences",
      "Yoga nidra and breathwork",
      "Ayurvedic sleep hygiene",
      "Sound bath relaxation",
    ],
    relatedServices: ["meditation", "sound-healing", "ayurveda-consultation"],
    illustration: photos.conditions.sleep,
  },
  {
    slug: "joint-pain",
    title: "Joint Pain",
    summary: "Safe mobility and strength for happier joints.",
    description:
      "Joint-friendly yoga therapy emphasizes range of motion, stability, and pain-aware progression, with Ayurvedic lifestyle tips for inflammation support.",
    approach: [
      "Joint-safe mobility drills",
      "Stability and alignment work",
      "Inflammation-aware lifestyle tips",
      "Paced strength building",
    ],
    relatedServices: ["therapeutic-yoga", "ayurveda-consultation"],
    illustration: photos.conditions.joint,
  },
  {
    slug: "digestive-disorders",
    title: "Digestive Disorders",
    summary: "Support gut health through yoga, breath, and Ayurveda.",
    description:
      "Digestive wellness is supported with twist and breath practices, stress reduction, and Ayurvedic dietary and routine guidance.",
    approach: [
      "Gentle digestive yoga",
      "Vagus-nerve friendly breathing",
      "Meal timing and diet tips",
      "Stress-gut connection work",
    ],
    relatedServices: ["ayurveda-consultation", "therapeutic-yoga", "meditation"],
    illustration: photos.conditions.digestive,
  },
  {
    slug: "womens-health",
    title: "Women's Health",
    summary: "Compassionate care across life stages and cycles.",
    description:
      "From menstrual wellness to prenatal and postnatal support, women's health offerings combine yoga therapy, Ayurveda, and restorative practices.",
    approach: [
      "Cycle-aware yoga practices",
      "Prenatal and postnatal care",
      "Hormonal lifestyle support",
      "Emotional wellbeing tools",
    ],
    relatedServices: [
      "prenatal-yoga",
      "postnatal-yoga",
      "ayurveda-consultation",
      "face-yoga",
    ],
    illustration: photos.conditions.womens,
  },
];

export function getConditionBySlug(slug: string) {
  return conditions.find((c) => c.slug === slug);
}
