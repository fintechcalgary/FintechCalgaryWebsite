/**
 * Application-wide constants
 * Centralized constants for better maintainability and DRY principles
 */

// API Endpoints
export const API_ENDPOINTS = {
  CONTACT: "/api/contact",
  SUBSCRIBE: "/api/subscribe",
  EXECUTIVE_APPLICATION: "/api/executive-application",
  PARTNER: "/api/partners",
  PARTNER_APPLICATIONS: "/api/partner-applications",
  PARTNER_APPLICATIONS_ME: "/api/partner-applications/me",
  UPLOAD: "/api/upload",
  SETTINGS: "/api/settings",
  EVENTS: "/api/events",
  EXECUTIVES: "/api/executives",
  EXECUTIVES_ORDER: "/api/executives/order",
  MEMBERS: "/api/members",
  EXECUTIVE_ROLES: "/api/executive-roles",
  CONTRACTS: "/api/contracts",
  DOCUMENTATION: "/api/documentation",
  DOCUMENTATION_FOLDERS: "/api/documentation/folders",
  DOCUMENTATION_DOCUMENTS: "/api/documentation/documents",
  DOCUMENTATION_FINANCE: "/api/documentation/finance",
  MARKETING_APPROVALS: "/api/marketing-approvals",
  USERS: "/api/users",
  COMMUNITY_POSTS: "/api/community-posts",
  CONVERGE_SESSION_TOKEN: "/api/converge/session-token",
  ARTICLES: "/api/articles",
  ARTICLES_GENERATE_SUMMARIES: "/api/articles/generate-summaries-simple",
  CHAT: "/api/chat",
  PARTNERS_ORDER: "/api/partners/order",
};

// Membership payments (charged via Elavon Converge hosted payment page)
export const MEMBERSHIP = {
  PREMIUM_PRICE: "5.00",
};

// MongoDB Collection Names
export const COLLECTIONS = {
  USERS: "users",
  EXECUTIVES: "executives",
  PARTNERS: "partners", // display list on public /partners page
  PARTNER_APPLICATIONS: "partnerApplications", // org signup applications
  EVENTS: "events",
  EXECUTIVE_APPLICATIONS: "executiveApplications",
  EXECUTIVE_ROLES: "executiveRoles",
  SETTINGS: "settings",
  MEMBERS: "members",
  LOGS: "logs",
  CONTRACTS: "contracts",
  FINANCE_DOCUMENTS: "financeDocuments",
  DOCUMENTATION_FOLDERS: "documentationFolders",
  DOCUMENTATION_DOCUMENTS: "documentationDocuments",
  MARKETING_APPROVALS: "marketingApprovals",
  COMMUNITY_POSTS: "communityPosts",
};

// File Upload Folders
export const UPLOAD_FOLDERS = {
  RESUMES: "resumes",
  PARTNER_LOGOS: "partnerLogos", // partner application org logos
  PARTNER_DISPLAY_LOGOS: "partner-logos", // display partners on public page
  EVENT_IMAGES: "eventImages",
  EVENT_APPLICATION_DOCUMENTS: "eventApplicationDocuments",
  EVENT_REGISTRATION_ATTACHMENTS: "eventRegistrationAttachments",
  COMMUNITY_BANNERS: "communityBanners",
  EXECUTIVE_IMAGES: "executiveImages",
  ROLE_IMAGES: "roleImages",
  ROLE_RESPONSIBILITIES: "role-responsibilities",
  FINANCE_DOCUMENTS: "finance-documents",
  MARKETING_CONTENT: "marketing-content",
};

// File Type Constants
export const FILE_TYPES = {
  PDF: {
    MIME_TYPES: ["application/pdf"],
    EXTENSIONS: ["pdf"],
    MAX_SIZE: 5 * 1024 * 1024, // 5MB
  },
  IMAGE: {
    MIME_TYPES: ["image/jpeg", "image/jpg", "image/png", "image/svg+xml"],
    EXTENSIONS: ["jpg", "jpeg", "png", "svg"],
    MAX_SIZE: 10 * 1024 * 1024, // 10MB
  },
  FINANCE: {
    MIME_TYPES: [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/msword",
      "text/csv",
      "text/plain",
    ],
    EXTENSIONS: ["pdf", "xlsx", "xls", "docx", "doc", "csv", "txt"],
    MAX_SIZE: 15 * 1024 * 1024, // 15MB
  },
  MARKETING: {
    MIME_TYPES: [
      "application/pdf",
      "image/jpeg",
      "image/jpg",
      "image/png",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/msword",
      "message/rfc822",
      "application/octet-stream",
    ],
    EXTENSIONS: ["pdf", "jpg", "jpeg", "png", "docx", "doc", "eml"],
    MAX_SIZE: 15 * 1024 * 1024, // 15MB
  },
  REGISTRATION_ATTACHMENT: {
    MIME_TYPES: [
      "application/pdf",
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/msword",
    ],
    EXTENSIONS: ["pdf", "jpg", "jpeg", "png", "webp", "docx", "doc"],
    MAX_SIZE: 10 * 1024 * 1024, // 10MB
  },
  EVENT_APPLICATION_DOCUMENT: {
    MIME_TYPES: [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/msword",
    ],
    EXTENSIONS: ["pdf", "docx", "doc"],
    MAX_SIZE: 10 * 1024 * 1024, // 10MB
  },
};

// Validation Constants
export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 6,
  USERNAME_MIN_LENGTH: 3,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
};

// Error Messages
export const ERROR_MESSAGES = {
  // General
  GENERIC_ERROR: "An unexpected error occurred. Please try again.",
  NETWORK_ERROR: "Network error. Please check your internet connection and try again.",
  TIMEOUT_ERROR: "Request timed out. Please try again.",
  UPLOAD_FAILED: "Failed to upload file. Please try again with a different file.",
  
  // Validation
  REQUIRED_FIELD: (fieldName) => `${fieldName} is required`,
  EMAIL_REQUIRED: "Email is required",
  EMAIL_INVALID: "Invalid email format",
  PASSWORD_MIN_LENGTH: `Password must be at least ${VALIDATION.PASSWORD_MIN_LENGTH} characters long`,
  USERNAME_MIN_LENGTH: `Username must be at least ${VALIDATION.USERNAME_MIN_LENGTH} characters long`,
  
  // Duplicate/Exists
  USERNAME_EXISTS: "Username already exists",
  USERNAME_EXISTS_DETAILED: "This username is already taken",
  ORGANIZATION_EXISTS: "Organization already exists",
  ORGANIZATION_EXISTS_DETAILED: "This organization name is already registered",
  
  // File Upload
  FILE_REQUIRED: (fileType) => `${fileType} file is required`,
  FILE_TYPE_INVALID: (allowedTypes) => `File type not allowed. Allowed types: ${allowedTypes.join(", ")}`,
  FILE_SIZE_EXCEEDED: (maxSizeMB) => `File size must be less than ${maxSizeMB}MB`,
  RESUME_UPLOAD_FAILED: "Failed to upload your resume. Please try again with a different file.",
  LOGO_UPLOAD_FAILED: "Failed to upload your logo. Please try again with a different file.",
  
  // Form Submission
  SUBMIT_FAILED: "Failed to submit. Please try again.",
  APPLICATION_SUBMIT_FAILED: "Failed to submit application. Please try again.",
  UPDATE_FAILED: "Failed to update. Please try again.",
  DELETE_FAILED: "Failed to delete. Please try again.",
  LOAD_FAILED: "Failed to load data. Please try again.",
  SAVE_ORDER_FAILED: "Failed to save order. Try again.",
  
  // API Specific
  CONTACT_FAILED: "Failed to send message. Please try again.",
  SUBSCRIBE_FAILED: "Failed to subscribe",
  REGISTER_FAILED: "Failed to register for event",
};

// Success Messages
export const SUCCESS_MESSAGES = {
  CONTACT_SENT: "Message sent successfully!",
  SUBSCRIBED: "Thank you for joining!",
  APPLICATION_SUBMITTED: "Application submitted successfully!",
  UPDATED: "Updated successfully!",
  DELETED: "Deleted successfully!",
};

export const SITE_CONTACT = {
  email: "fintech.calgary@gmail.com",
  mailto: "mailto:fintech.calgary@gmail.com",
  addressName: "University of Calgary",
  addressLine: "2500 University Dr NW, Calgary, AB T2N 1N4",
};

export const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/fintechcalgary/",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/fintech.calgary/",
  },
  {
    label: "GitHub",
    href: "https://github.com/fintechcalgary",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@fintech.calgary",
  },
];

// Email Constants
export const EMAIL = {
  CONTACT_FROM: (domain) => `FinTech Calgary <contact@${domain}>`,
  CONTACT_TO: ["rojnovyotam@gmail.com", "fintech.calgary@gmail.com"],
  SENDGRID_FROM: "rojnovyotam@gmail.com",
  SUBJECTS: {
    CONTACT_FORM: (subject) => `New Contact Form Submission: ${subject}`,
    WELCOME: "Welcome to FinTech Calgary!",
    REGISTRATION_CONFIRMED: (eventTitle) => `Registration Confirmed: ${eventTitle}`,
  },
};

// HTTP Methods
export const HTTP_METHODS = {
  GET: "GET",
  POST: "POST",
  PUT: "PUT",
  DELETE: "DELETE",
  PATCH: "PATCH",
};

// Content Types
export const CONTENT_TYPES = {
  JSON: "application/json",
  FORM_DATA: "multipart/form-data",
};

// Status Types
export const STATUS = {
  SUCCESS: "success",
  ERROR: "error",
  LOADING: "loading",
  IDLE: "idle",
};

// User Roles
export const USER_ROLES = {
  ADMIN: "admin",
  OUTREACH: "outreach",
  FINANCE: "finance",
  EVENTS: "events",
  MARKETING: "marketing",
  PROJECTS: "projects",
  MEMBER: "member",
  ASSOCIATE: "associate",
};

export const STAFF_ROLE_LABELS = {
  [USER_ROLES.ADMIN]: "Admin",
  [USER_ROLES.OUTREACH]: "Outreach",
  [USER_ROLES.FINANCE]: "Finance",
  [USER_ROLES.EVENTS]: "Events",
  [USER_ROLES.MARKETING]: "Marketing",
  [USER_ROLES.PROJECTS]: "Projects",
};

// Application Status (executive applications — uses "approved", not partner "accepted")
export const APPLICATION_STATUS = {
  PENDING: "pending",
  APPROVED: "approved",
  REJECTED: "rejected",
};

/** Partner org signup application workflow (see APPROVAL_STATUS_META in statusBadges.js). */
export const PARTNER_APPLICATION_STATUS = {
  PENDING: "pending",
  ACCEPTED: "accepted",
  REJECTED: "rejected",
};

export const PARTNER_APPLICATION_STATUS_OPTIONS = [
  { value: PARTNER_APPLICATION_STATUS.PENDING, label: "Pending" },
  { value: PARTNER_APPLICATION_STATUS.ACCEPTED, label: "Accepted" },
  { value: PARTNER_APPLICATION_STATUS.REJECTED, label: "Rejected" },
];

export const PARTNER_APPLICATION_FIELD = {
  APPROVAL_STATUS: "approvalStatus",
};

/** Stored event.type values for events, webinars, and competitions. */
export const EVENT_TYPE = {
  EVENT: "event",
  WEBINAR: "webinar",
  COMPETITION: "competition",
};

export const EVENT_TYPE_OPTIONS = [
  { value: EVENT_TYPE.EVENT, label: "Event" },
  { value: EVENT_TYPE.WEBINAR, label: "Webinar" },
  { value: EVENT_TYPE.COMPETITION, label: "Competition" },
];

// Contract Pipeline Stages (in order, from the contract approvals process flow)
export const CONTRACT_STAGES = [
  {
    id: "outreach-meetings",
    label: "Outreach Meetings",
    role: "Advisors / Outreach Manager",
    description:
      "Advisors / Outreach Manager conduct meetings with potential partners.",
  },
  {
    id: "eoi-submission",
    label: "EOI Submission",
    role: "Advisors / Outreach Manager",
    description:
      "Outreach team fills out and submits the EOI (Expression of Interest) form.",
  },
  {
    id: "eoi-review",
    label: "EOI Review",
    role: "Operations Manager",
    description:
      "Operations Manager reviews the EOI and decides whether to proceed.",
  },
  {
    id: "legal-team-draft",
    label: "Assign to Legal Team & Draft",
    role: "Legal Manager",
    description:
      "Legal Manager assigns the matter to the legal team to draft the contract.",
  },
  {
    id: "legal-review",
    label: "Legal Review",
    role: "Legal Manager",
    description: "Legal Manager reviews the drafted contract.",
  },
  {
    id: "ops-director-approval",
    label: "Operations Director Approval",
    role: "Operations Director",
    description: "Contract is sent to the Operations Director for approval.",
  },
  {
    id: "ceo-approval",
    label: "CEO Approval",
    role: "CEO",
    description: "Contract is sent to the CEO for final approval.",
  },
  {
    id: "execution-signature",
    label: "Send for Execution & Signature",
    role: "Outreach Team",
    description:
      "Once approved, Outreach team sends the contract out for execution and signature.",
  },
];

// Index of the stage that requires the EOI PDF to be attached before advancing
export const CONTRACT_EOI_STAGE_INDEX = 1;

// Contract Status
export const CONTRACT_STATUS = {
  ACTIVE: "active",
  DO_NOT_PROCEED: "do-not-proceed",
  COMPLETED: "completed",
};

// Contract Stage Actions
export const CONTRACT_STAGE_ACTIONS = {
  APPROVE: "approve",
  DO_NOT_PROCEED: "do-not-proceed",
};

// Marketing approval workflow statuses
export const MARKETING_APPROVAL_STATUS = {
  PENDING: "pending",
  APPROVED: "approved",
  REJECTED: "rejected",
};

// Documentation sections / default folders
export const DOCUMENTATION_SECTIONS = {
  FINANCE: "finance",
  PARTNERSHIP_AGREEMENTS: "partnership-agreements",
};

export const DEFAULT_DOCUMENTATION_FOLDERS = [
  {
    slug: DOCUMENTATION_SECTIONS.FINANCE,
    name: "Finance",
    description:
      "Excel, Word, PDF, and other finance documents for tracking club finances.",
    protected: true,
  },
  {
    slug: DOCUMENTATION_SECTIONS.PARTNERSHIP_AGREEMENTS,
    name: "Partnership Agreements",
    description:
      "Signed partnership agreements, MOUs, and related partner documents.",
    protected: true,
  },
];

