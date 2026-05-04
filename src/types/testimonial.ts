export type Testimonial = {
  _id?: string;
  review: string;
  authorName: string;
  authorRole: string;
  authorImg: string;
  rating?: number;
  company?: string;
  isFeatured?: boolean;
  createdAt?: string;
};
