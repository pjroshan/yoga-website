import { photos } from "@/lib/data/images";

export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  icon: string;
  image: string;
  highlight?: boolean;
};

export const services: Service[] = [
  {
    slug: "therapeutic-yoga",
    title: "Therapeutic Yoga",
    shortDescription: "Personalized yoga therapy for healing and rehabilitation.",
    description:
      "Evidence-informed therapeutic yoga sessions designed around your health goals, mobility, and medical history. Ideal for chronic pain, recovery, and long-term wellness.",
    benefits: [
      "Pain relief and improved mobility",
      "Personalized asana and breathwork",
      "Safe modifications for all bodies",
      "Supports chronic condition management",
    ],
    icon: "HeartPulse",
    image: photos.services.therapeutic,
    highlight: true,
  },
  {
    slug: "online-yoga-classes",
    title: "Online Yoga Classes",
    shortDescription: "Live virtual classes you can join from anywhere.",
    description:
      "Join guided online yoga sessions from the comfort of your home. Classes are interactive, paced for beginners to intermediate practitioners, and focused on sustainable progress.",
    benefits: [
      "Flexible scheduling",
      "Live guidance and corrections",
      "Accessible from any device",
      "Community accountability",
    ],
    icon: "MonitorPlay",
    image: photos.services.online,
  },
  {
    slug: "meditation",
    title: "Meditation",
    shortDescription: "Guided practices for calm, clarity, and emotional balance.",
    description:
      "Learn meditation techniques that reduce stress, improve focus, and cultivate inner stillness. Sessions include breath awareness, mindfulness, and restorative practices.",
    benefits: [
      "Reduced stress and anxiety",
      "Better sleep quality",
      "Improved emotional regulation",
      "Greater mental clarity",
    ],
    icon: "Brain",
    image: photos.services.meditation,
    highlight: true,
  },
  {
    slug: "ayurveda-consultation",
    title: "Ayurveda Consultation",
    shortDescription: "Classical Ayurvedic assessment and lifestyle guidance.",
    description:
      "Comprehensive Ayurvedic consultations with Dr. Harsha Mohan covering prakriti assessment, diet, daily routines, and natural therapies tailored to your constitution.",
    benefits: [
      "Dosha-based recommendations",
      "Diet and lifestyle planning",
      "Natural healing strategies",
      "Root-cause focused care",
    ],
    icon: "Leaf",
    image: photos.services.ayurveda,
    highlight: true,
  },
  {
    slug: "sound-healing",
    title: "Sound Healing",
    shortDescription: "Immersive sound baths for deep relaxation and release.",
    description:
      "Certified sound healing sessions using therapeutic frequencies to calm the nervous system, release tension, and restore energetic balance.",
    benefits: [
      "Deep nervous system reset",
      "Emotional release and calm",
      "Improved sleep and focus",
      "Complementary to yoga therapy",
    ],
    icon: "Music",
    image: photos.services.sound,
    highlight: true,
  },
  {
    slug: "reiki-healing",
    title: "Reiki Healing",
    shortDescription: "Gentle energy healing for balance and wellbeing.",
    description:
      "Certified Reiki sessions that support energetic alignment, emotional healing, and a renewed sense of peace. Suitable as a standalone practice or alongside yoga therapy.",
    benefits: [
      "Energy balancing",
      "Emotional wellbeing support",
      "Relaxation and grounding",
      "Holistic complementary care",
    ],
    icon: "Sparkles",
    image: photos.services.reiki,
    highlight: true,
  },
  {
    slug: "face-yoga",
    title: "Face Yoga",
    shortDescription: "Natural facial toning and relaxation techniques.",
    description:
      "Face yoga combines gentle facial exercises, massage, and breathwork to support circulation, reduce tension, and promote a naturally radiant appearance.",
    benefits: [
      "Improved facial circulation",
      "Reduced jaw and facial tension",
      "Natural glow and tone",
      "Relaxation and mindfulness",
    ],
    icon: "Smile",
    image: photos.services.face,
  },
  {
    slug: "prenatal-yoga",
    title: "Prenatal Yoga",
    shortDescription: "Safe, nurturing yoga for pregnancy wellness.",
    description:
      "Prenatal yoga sessions designed to support comfort, breath, and emotional wellbeing throughout pregnancy, with careful modifications for each trimester.",
    benefits: [
      "Supports pregnancy comfort",
      "Breathwork for labor readiness",
      "Gentle strength and mobility",
      "Emotional grounding",
    ],
    icon: "Baby",
    image: photos.services.prenatal,
  },
  {
    slug: "postnatal-yoga",
    title: "Postnatal Yoga",
    shortDescription: "Gentle recovery and reconnection after birth.",
    description:
      "Postnatal yoga helps rebuild strength, restore core and pelvic awareness, and support emotional recovery with compassionate, progressive practices.",
    benefits: [
      "Safe postpartum recovery",
      "Core and posture support",
      "Stress reduction for new parents",
      "Gradual return to movement",
    ],
    icon: "HeartHandshake",
    image: photos.services.postnatal,
  },
  {
    slug: "kids-yoga",
    title: "Kids Yoga",
    shortDescription: "Playful mindfulness and movement for children.",
    description:
      "Age-appropriate kids yoga that builds body awareness, focus, and emotional resilience through playful postures, breathing games, and calm-down practices.",
    benefits: [
      "Improved focus and coordination",
      "Emotional regulation skills",
      "Fun, screen-free activity",
      "Confidence through movement",
    ],
    icon: "Users",
    image: photos.services.kids,
  },
  {
    slug: "weight-loss-programs",
    title: "Weight Loss Programs",
    shortDescription: "Sustainable yoga and lifestyle-based weight support.",
    description:
      "Integrated programs combining therapeutic yoga, mindful movement, Ayurvedic nutrition guidance, and lifestyle coaching for healthy, lasting weight management.",
    benefits: [
      "Sustainable habit building",
      "Metabolic and digestive support",
      "Stress-related eating awareness",
      "Personalized weekly plans",
    ],
    icon: "Scale",
    image: photos.services.weight,
  },
  {
    slug: "lifestyle-coaching",
    title: "Lifestyle Coaching",
    shortDescription: "Practical guidance for balanced daily living.",
    description:
      "One-to-one lifestyle coaching rooted in yoga and Ayurveda to help you create routines around sleep, nutrition, movement, and stress that fit real life.",
    benefits: [
      "Personalized daily routines",
      "Sleep and stress strategies",
      "Nutrition and habit support",
      "Accountable progress tracking",
    ],
    icon: "Compass",
    image: photos.services.lifestyle,
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
