// Sanity schema for Project document type
// To use: Add this to your Sanity Studio's schema configuration
const project = {
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "location",
      title: "Location",
      type: "string",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "description",
      title: "Description",
      type: "text",
      rows: 5,
    },
    {
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "Live", value: "live" },
          { title: "Upcoming", value: "upcoming" },
        ],
      },
      initialValue: "live",
    },
    {
      name: "price",
      title: "Starting Price",
      type: "string",
    },
    {
      name: "size",
      title: "Size Range",
      type: "string",
    },
    {
      name: "type",
      title: "Property Type",
      type: "string",
    },
    {
      name: "images",
      title: "Images",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            {
              name: "alt",
              title: "Alt Text",
              type: "string",
            },
          ],
        },
      ],
    },
    {
      name: "amenities",
      title: "Amenities",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "name", title: "Name", type: "string" },
            {
              name: "icon",
              title: "Icon",
              type: "string",
              description: "Icon identifier (pool, fitness, garden, club, kids, security, concierge, lounge, yoga, ev, smart, spa, theater, business, jogging, tennis)",
            },
          ],
        },
      ],
    },
    {
      name: "floorPlans",
      title: "Floor Plans",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            {
              name: "alt",
              title: "Label",
              type: "string",
            },
          ],
        },
      ],
    },
    {
      name: "brochure",
      title: "Brochure PDF",
      type: "file",
      options: {
        accept: ".pdf",
      },
    },
    {
      name: "mapUrl",
      title: "Google Maps Embed URL",
      type: "url",
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "location",
      media: "images.0",
    },
  },
};

export default project;
