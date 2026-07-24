export type Testimonial = {
  id: string;
  name: string;
  role: string;
  rating: number;
  date: string;
  text: string;
  avatarInitials: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Ananya Sharma",
    role: "Therapeutic Yoga Client",
    rating: 5,
    date: "2 weeks ago",
    text: "Dr. Harsha's therapeutic sessions completely changed how I manage my chronic back pain. The guidance is precise, calm, and genuinely caring. I feel stronger and more at ease every week.",
    avatarInitials: "AS",
  },
  {
    id: "2",
    name: "Rahul Mehta",
    role: "Meditation Student",
    rating: 5,
    date: "1 month ago",
    text: "I joined for stress and sleep issues. The meditation and breathwork practices are simple yet powerful. Within a few weeks my evenings felt quieter and my sleep improved.",
    avatarInitials: "RM",
  },
  {
    id: "3",
    name: "Priya Nair",
    role: "Ayurveda Consultation",
    rating: 5,
    date: "3 weeks ago",
    text: "The Ayurveda consultation was thorough and practical. Diet and routine suggestions were realistic for my lifestyle. I finally feel like I have a plan that fits me.",
    avatarInitials: "PN",
  },
  {
    id: "4",
    name: "Neha Kapoor",
    role: "Sound Healing Participant",
    rating: 5,
    date: "1 month ago",
    text: "The sound healing circle was one of the most deeply relaxing experiences I've had. Soft, professional, and restorative—exactly what I needed after a hectic month.",
    avatarInitials: "NK",
  },
  {
    id: "5",
    name: "Vikram Joshi",
    role: "Online Yoga Member",
    rating: 5,
    date: "2 months ago",
    text: "Online classes are well structured and easy to follow. Dr. Harsha notices details even on video and offers thoughtful modifications. Premium wellness from home.",
    avatarInitials: "VJ",
  },
];
