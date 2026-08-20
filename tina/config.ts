import { defineConfig } from "tinacms";

// Branch Tina reads/writes. Falls back to main for local dev.
const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

export default defineConfig({
  branch,
  clientId: process.env.TINA_PUBLIC_CLIENT_ID || "",
  token: process.env.TINA_TOKEN || "",

  build: {
    outputFolder: "admin", // editor served at /admin
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "images", // uploads land in public/images
      publicFolder: "public",
    },
  },

  schema: {
    collections: [
      // ---- Global site settings ----
      {
        name: "settings",
        label: "Site Settings",
        path: "src/content/settings",
        format: "json",
        ui: { allowedActions: { create: false, delete: false } },
        fields: [
          { type: "string", name: "businessName", label: "Business Name", required: true },
          { type: "string", name: "tagline", label: "Tagline" },
          { type: "string", name: "phone", label: "Phone" },
          { type: "string", name: "email", label: "Email" },
          { type: "string", name: "address", label: "Address" },
          { type: "string", name: "hours", label: "Hours" },
          { type: "string", name: "primaryColor", label: "Brand Color (hex)" },
          { type: "string", name: "ctaLabel", label: "Button Label" },
          { type: "string", name: "ctaLink", label: "Button Link" },
        ],
      },

      // ---- Home page content ----
      {
        name: "pages",
        label: "Home Page",
        path: "src/content/pages",
        format: "json",
        ui: { allowedActions: { create: false, delete: false } },
        fields: [
          { type: "string", name: "seoTitle", label: "SEO Title", description: "Shows in the browser tab and Google results.", required: true },
          { type: "string", name: "seoDescription", label: "SEO Description", description: "The gray summary line under your title in Google.", ui: { component: "textarea" } },
          { type: "string", name: "heroTagline", label: "Hero — small label" },
          { type: "string", name: "heroLede", label: "Hero — lede line", ui: { component: "textarea" } },
          { type: "string", name: "invitationHeading", label: "Invitation — heading", ui: { component: "textarea" } },
          { type: "string", name: "invitationBody", label: "Invitation — body", ui: { component: "textarea" } },
          { type: "string", name: "compassHeading", label: "Compass section — heading" },
          { type: "string", name: "compassBody", label: "Compass section — body", ui: { component: "textarea" } },
          { type: "string", name: "apartQuote", label: "What Sets Us Apart — quote", ui: { component: "textarea" } },
          { type: "string", name: "apartBody", label: "What Sets Us Apart — body", ui: { component: "textarea" } },
          { type: "string", name: "storyHeading", label: "Story teaser — heading" },
          { type: "string", name: "storyBody", label: "Story teaser — body", ui: { component: "textarea" } },
        ],
      },

      // ---- Planning tiers ----
      {
        name: "tiers",
        label: "Planning Tiers",
        path: "src/content/tiers",
        format: "md",
        fields: [
          { type: "string", name: "title", label: "Tier Name", isTitle: true, required: true },
          { type: "number", name: "order", label: "Display Order" },
          { type: "string", name: "priceLabel", label: "Price Label", description: "e.g. From $295, or Custom." },
          { type: "string", name: "tagline", label: "Tagline" },
          { type: "string", name: "bestFor", label: "Best For", ui: { component: "textarea" } },
          { type: "string", name: "includes", label: "What's Included", list: true },
        ],
      },

      // ---- Testimonials ----
      {
        name: "testimonials",
        label: "Testimonials",
        path: "src/content/testimonials",
        format: "md",
        fields: [
          { type: "string", name: "quote", label: "Quote", isTitle: true, required: true, ui: { component: "textarea" } },
          { type: "string", name: "name", label: "Client Name" },
          { type: "string", name: "detail", label: "Trip / Detail" },
          { type: "number", name: "order", label: "Display Order" },
        ],
      },

      // ---- Resources / lead magnets ----
      {
        name: "resources",
        label: "Resources",
        path: "src/content/resources",
        format: "md",
        fields: [
          { type: "string", name: "title", label: "Resource Title", isTitle: true, required: true },
          { type: "number", name: "order", label: "Display Order" },
          { type: "string", name: "summary", label: "Summary", ui: { component: "textarea" } },
          { type: "string", name: "fileLabel", label: "File Label", description: "e.g. Free PDF" },
          { type: "string", name: "downloadLink", label: "Download Link", description: "Where the file lives (leave blank until ready)." },
        ],
      },
    ],
  },
});
