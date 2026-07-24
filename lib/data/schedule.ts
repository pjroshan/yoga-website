export type ScheduleSlot = {
  day: string;
  time: string;
  className: string;
  mode: "In-Studio" | "Online" | "Hybrid";
};

export const weeklySchedule: ScheduleSlot[] = [
  { day: "Monday", time: "6:30 AM", className: "Morning Therapeutic Yoga", mode: "Hybrid" },
  { day: "Monday", time: "7:00 PM", className: "Meditation & Breathwork", mode: "Online" },
  { day: "Tuesday", time: "7:00 AM", className: "Yoga for Back & Neck", mode: "In-Studio" },
  { day: "Tuesday", time: "6:30 PM", className: "Sound Healing Circle", mode: "In-Studio" },
  { day: "Wednesday", time: "6:30 AM", className: "Morning Flow Yoga", mode: "Hybrid" },
  { day: "Wednesday", time: "7:00 PM", className: "Prenatal Yoga", mode: "Online" },
  { day: "Thursday", time: "7:00 AM", className: "Therapeutic Yoga", mode: "In-Studio" },
  { day: "Thursday", time: "6:30 PM", className: "Meditation Deep Dive", mode: "Online" },
  { day: "Friday", time: "6:30 AM", className: "Gentle Morning Yoga", mode: "Hybrid" },
  { day: "Friday", time: "7:00 PM", className: "Reiki & Relaxation", mode: "In-Studio" },
  { day: "Saturday", time: "8:00 AM", className: "Weekend Wellness Yoga", mode: "In-Studio" },
  { day: "Saturday", time: "5:00 PM", className: "Yoga + Meditation + Sound", mode: "In-Studio" },
  { day: "Sunday", time: "8:30 AM", className: "Kids Yoga", mode: "In-Studio" },
  { day: "Sunday", time: "6:00 PM", className: "Restorative Yoga", mode: "Online" },
];

export type PricingPackage = {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
};

export const pricingPackages: PricingPackage[] = [
  {
    id: "yoga",
    name: "Yoga",
    price: "₹2,499",
    period: "/ month",
    description: "Weekly therapeutic and group yoga sessions.",
    features: [
      "8 group classes / month",
      "Online or in-studio access",
      "Beginner-friendly guidance",
      "Community WhatsApp support",
    ],
  },
  {
    id: "yoga-meditation",
    name: "Yoga + Meditation",
    price: "₹3,499",
    period: "/ month",
    description: "Movement and mindfulness for balanced living.",
    features: [
      "Everything in Yoga",
      "4 guided meditation sessions",
      "Breathwork toolkit",
      "Monthly progress check-in",
    ],
    highlighted: true,
  },
  {
    id: "complete",
    name: "Yoga + Meditation + Sound Healing",
    price: "₹4,999",
    period: "/ month",
    description: "Our complete immersion for deep restoration.",
    features: [
      "Everything in Yoga + Meditation",
      "2 sound healing sessions",
      "Priority booking",
      "Personalized lifestyle tips",
    ],
  },
];
