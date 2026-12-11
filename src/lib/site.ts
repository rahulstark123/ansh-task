export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://tasksos.rasimlabs.store";

/** Product name shown across the app. Sits alongside the Rasim Labs parent brand. */
export const SITE_NAME = "Tasks";
export const BRAND_WORDMARK = SITE_NAME;
/** Short product name shown in the logo lockup, with "By Rasim Labs" beneath it. */
export const BRAND_PRODUCT_NAME = "Tasks";

/** Product name used on invoices and receipts. ANSH Apps is the billing entity, so this stays as it was. */
export const BILLING_PRODUCT_NAME = "ANSH Tasks";

/** Parent company. Tasks is an initiative by Rasim Labs. */
export const PARENT_NAME = "Rasim Labs";
export const PARENT_URL = "https://rasimlabs.store";
export const PARENT_LOGO_PATH = "/rasim-labs-logo.svg";
export const COMPANY_NAME = "ANSH Apps";
export const COMPANY_URL = "https://anshapps.com";
export const SAATHI_URL = "https://saathi.anshapps.com";

/** Government of India Udyam registration for ANSH Apps. */
export const UDYAM_REGISTRATION_NUMBER = "UDYAM-BR-23-0127857";

/** GST Identification Number (GSTIN) for ANSH Apps. */
export const GSTIN = "10DIUPR1358M1ZP";

export const DEFAULT_TITLE =
  "Tasks — Task & Project Management App for MSME Teams";
export const DEFAULT_DESCRIPTION =
  "Tasks, an initiative by Rasim Labs, is an all-in-one task and project workspace for MSMEs — Kanban boards, Brain Boards, activity feed, announcements, and support. Free to start at tasksos.rasimlabs.store.";

/** Used when file-based opengraph-image is unavailable. */
export const OG_IMAGE_PATH = "/rasim-labs-logo.svg";
export const OG_IMAGE_ALT =
  "Tasks — task and project management workspace for MSME teams, an initiative by Rasim Labs";

export const SEO_KEYWORDS = [
  "Tasks",
  "Tasks",
  "Rasim Labs",
  "ansh tasks",
  "ansh task app",
  "tasksos.rasimlabs.store",
  "task management app",
  "project management software",
  "MSME task manager",
  "MSME project management",
  "kanban board",
  "team collaboration tool",
  "task tracker for teams",
  "project workspace India",
  "brain board whiteboard",
  "activity feed",
  "workspace announcements",
  "free task management",
  "Zoho Projects alternative",
  "Monday.com alternative India",
] as const;

/** Subdomain hostname for Google site-name alternateName fallback (must be lowercase). */
export const SITE_HOSTNAME = "tasksos.rasimlabs.store";

/** Optional: set GOOGLE_SITE_VERIFICATION in env for Search Console. */
export const GOOGLE_SITE_VERIFICATION =
  process.env.GOOGLE_SITE_VERIFICATION ?? undefined;
