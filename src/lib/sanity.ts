import { createClient, SanityClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";
import { SanityImageSource } from "@sanity/image-url/lib/types/types";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
const isSanityConfigured = /^[a-z0-9-]+$/.test(projectId);

export const client: SanityClient = isSanityConfigured
  ? createClient({
      projectId,
      dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
      apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01",
      useCdn: true,
    })
  : ({
      fetch: async () => [],
    } as unknown as SanityClient);

const builder = isSanityConfigured ? imageUrlBuilder(client) : null;

export function urlFor(source: SanityImageSource) {
  if (!builder) {
    // Return a dummy builder that returns placeholder
    return {
      width: () => ({ height: () => ({ url: () => "" }), url: () => "" }),
      height: () => ({ url: () => "" }),
      url: () => "",
    } as ReturnType<typeof imageUrlBuilder.prototype.image>;
  }
  return builder.image(source);
}

// Queries
export const projectsQuery = `*[_type == "project"] | order(_createdAt desc) {
  _id,
  title,
  slug,
  location,
  description,
  status,
  "heroImage": images[0],
  images,
  amenities,
  floorPlans,
  "brochureUrl": brochure.asset->url
}`;

export const projectBySlugQuery = `*[_type == "project" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  location,
  description,
  status,
  images,
  amenities,
  floorPlans,
  "brochureUrl": brochure.asset->url,
  mapUrl,
  price,
  size,
  type
}`;

export const featuredProjectsQuery = `*[_type == "project" && status == "live"] | order(_createdAt desc)[0...6] {
  _id,
  title,
  slug,
  location,
  description,
  status,
  "heroImage": images[0],
  type,
  price
}`;
