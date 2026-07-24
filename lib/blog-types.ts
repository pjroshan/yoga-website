export const blogCategories = [
  "Yoga",
  "Ayurveda",
  "Nutrition",
  "Recipes",
  "Meditation",
  "Lifestyle",
] as const;

export type BlogCategory = (typeof blogCategories)[number];

export type BlogPostMeta = {
  slug: string;
  title: string;
  description: string;
  category: BlogCategory;
  date: string;
  cover: string;
  tags: string[];
  featured?: boolean;
  readingTime: string;
};

export type BlogPost = BlogPostMeta & {
  content: string;
};
