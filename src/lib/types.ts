export interface Project {
  _id: string;
  title: string;
  slug: { current: string };
  location: string;
  description: string;
  status: "live" | "upcoming";
  heroImage?: SanityImage;
  images?: SanityImage[];
  amenities?: Amenity[];
  floorPlans?: SanityImage[];
  brochureUrl?: string;
  mapUrl?: string;
  price?: string;
  size?: string;
  type?: string;
}

export interface SanityImage {
  _key?: string;
  asset: {
    _ref: string;
    _type: string;
  };
  alt?: string;
}

export interface Amenity {
  _key?: string;
  name: string;
  icon?: string;
}
