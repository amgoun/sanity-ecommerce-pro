export type Category = {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  description?: string;
  image?: string;
  imageAlt?: string;
  parentCategory?: {
    _ref: string;
  };
  isActive: boolean;
  sortOrder: number;
};

// Legacy type for backward compatibility
export type LegacyCategory = {
  title: string;
  id: number;
  img: string;
};
