// ===========================================
// AMASI Event Platform - Type Definitions
// ===========================================

// -------------------------------------------
// Airtable Record Types
// -------------------------------------------

export interface AirtableRecord<T = Record<string, unknown>> {
  id: string;
  fields: T;
  createdTime?: string;
}

// -------------------------------------------
// Convocation Types
// -------------------------------------------

export interface ConvocationFields {
  "CONVOCATION NUMBER": string;
  "AMASI Number": string;
  "Name": string;
  "Category": "Skill Course with FMAS Exam - Surgeon" | "Skill Course with FMAS Exam - Gynaecology" | string;
  "Email": string;
  "MOBILE": string;
  "SKILL COURSE PLACE": string;
  "Skill Course Name"?: string;
  
  // Address Fields
  "The Address Shown Above is Correct"?: "Yes" | "No" | "";
  "Flat/Door/Block No"?: string;
  "Area/Locality"?: string;
  "Road/Street/Lane"?: string;
  "City/District"?: string;
  "STATE"?: string;
  "POSTAL/PIN CODE"?: string;
  "Full address"?: string;
  
  // Convocation Fields
  "Are you available for convocation?"?: "Yes" | "No" | "";
  "UPDATED ARE YOU AVAILABLE"?: string;
  
  // Certificate Fields
  "FMAS Certificate FULL"?: AirtableAttachment[];
  "FMAS E certificate"?: AirtableAttachment[];
  "Direct Download URL"?: string;
  "QR CODE"?: AirtableAttachment[];
  "E BADGE"?: AirtableAttachment[];
  "CONVOCATION BADGE"?: AirtableAttachment[];
  "certificate_number"?: string;
  
  // Dispatch Fields
  "Send certificate"?: "✅ Yes, we can send" | "❌ No" | "";
  "Dispatch Status"?: "Pending" | "Ready" | "Dispatched" | "Delivered" | "RTO" | "";
  "Tracking Number"?: string;
  "Tracking status"?: "In Transit" | "Delivered" | "RTO" | "";
  "Dispatched to DTDC"?: string;
  "Billing Date"?: string;
  "Sticker Printed"?: boolean;
  "Reprint Check box"?: boolean;
  "Label"?: AirtableAttachment[];
  
  // Validation Fields
  "AMASI Number Match Status"?: "matched" | "not matched" | "";
  "DISCREPANCY"?: string;
  
  // Form Links
  "FORM"?: string;
  "new Form for Address"?: string;
  "AIRTABLE FORM"?: string;
  
  // Timestamps
  "UPDATED TIME"?: string;
  "record updated"?: string;
  "Last Modified Tracking status"?: string;
}

export type ConvocationRecord = AirtableRecord<ConvocationFields>;

// -------------------------------------------
// Event Types
// -------------------------------------------

export type EventType = 
  | "Skill Course" 
  | "Conference" 
  | "Convocation" 
  | "EC Meeting" 
  | "Workshop";

export type EventProgram = "FMAS" | "MMAS" | "DiPMAS" | "General";

export type EventStatus = 
  | "Draft" 
  | "Published" 
  | "Ongoing" 
  | "Completed" 
  | "Archived";

export interface EventFields {
  event_id?: number;
  event_code: string;
  event_name: string;
  event_type: EventType;
  program: EventProgram;
  venue: string;
  city: string;
  state: string;
  start_date: string;
  end_date: string;
  status: EventStatus;
  registration_open: boolean;
  tito_event_slug?: string;
  total_capacity?: number;
  created_at?: string;
  updated_at?: string;
}

export type EventRecord = AirtableRecord<EventFields>;

// -------------------------------------------
// Participant Types
// -------------------------------------------

export type TicketType = 
  | "Surgeon" 
  | "Gynaecology" 
  | "PG" 
  | "Faculty" 
  | "VIP" 
  | "Organizer"
  | "Skill Course with FMAS Exam - Surgeon"
  | "Skill Course with FMAS Exam - Gynaecology"
  | string;

export type ParticipantRole = 
  | "Delegate" 
  | "Faculty" 
  | "Chairperson" 
  | "Moderator" 
  | "Organizer" 
  | "Sponsor"
  | "VIP";

export interface ParticipantFields {
  participant_id?: number;
  registration_number: string;
  event: string[];
  first_name: string;
  last_name: string;
  full_name?: string;
  email: string;
  phone: string;
  ticket_type: TicketType;
  role: ParticipantRole;
  amasi_number?: string;
  organization?: string;
  city?: string;
  state?: string;
  checked_in: boolean;
  checked_in_at?: string;
  badge_printed: boolean;
  tito_ticket_url?: string;
  tito_reference?: string;
  custom_data?: string;
  notes?: string;
  created_at?: string;
  updated_at?: string;
}

export type ParticipantRecord = AirtableRecord<ParticipantFields>;

// -------------------------------------------
// Certificate Types
// -------------------------------------------

export type CertificateType = 
  | "Completion" 
  | "Participation" 
  | "Faculty";

export interface CertificateTemplateFields {
  template_id?: number;
  template_name: string;
  program: EventProgram;
  certificate_type: CertificateType;
  background?: AirtableAttachment[];
  layout_json: string;
  created_at?: string;
}

export type CertificateTemplateRecord = AirtableRecord<CertificateTemplateFields>;

// -------------------------------------------
// Badge Types
// -------------------------------------------

export type BadgeType = "Full" | "Overlay" | "Label";

export interface BadgeTemplateFields {
  template_id?: number;
  template_name: string;
  badge_type: BadgeType;
  ticket_types: TicketType[];
  width_mm: number;
  height_mm: number;
  background?: AirtableAttachment[];
  layout_json: string;
  created_at?: string;
}

export type BadgeTemplateRecord = AirtableRecord<BadgeTemplateFields>;

export interface BadgeElement {
  type: "text" | "qrcode" | "image";
  field?: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
  size?: number;
  fontSize?: number;
  fontWeight?: "normal" | "bold";
  color?: string;
  align?: "left" | "center" | "right";
  src?: string;
}

export interface BadgeLayout {
  width: number;
  height: number;
  unit: "mm" | "px" | "in";
  background?: string;
  elements: BadgeElement[];
}

// -------------------------------------------
// Feedback Types
// -------------------------------------------

export type QuestionType = 
  | "rating" 
  | "text" 
  | "longtext" 
  | "multiple" 
  | "checkbox" 
  | "dropdown";

export interface FeedbackQuestion {
  id: string;
  type: QuestionType;
  text: string;
  required: boolean;
  options?: string[];
  min?: number;
  max?: number;
}

export interface FeedbackFormFields {
  form_id?: number;
  form_name: string;
  event: string[];
  questions: string; // JSON string of FeedbackQuestion[]
  is_active: boolean;
  created_at?: string;
}

export type FeedbackFormRecord = AirtableRecord<FeedbackFormFields>;

export interface FeedbackResponseFields {
  response_id?: number;
  form: string[];
  participant?: string[];
  email: string;
  responses: string; // JSON string
  overall_rating?: number;
  submitted_at?: string;
}

export type FeedbackResponseRecord = AirtableRecord<FeedbackResponseFields>;

// -------------------------------------------
// User & Auth Types
// -------------------------------------------

export type UserRole = "Super Admin" | "Event Coordinator" | "Registration Desk";

export interface UserFields {
  user_id?: number;
  name: string;
  email: string;
  password_hash: string;
  role: UserRole;
  events_access: string[];
  is_active: boolean;
  created_at?: string;
}

export type UserRecord = AirtableRecord<UserFields>;

// NextAuth type augmentations (uncomment when next-auth is installed)
// declare module "next-auth" {
//   interface Session {
//     user: {
//       id: string;
//       email: string;
//       name: string;
//       role: UserRole;
//       events_access: string[];
//     };
//   }
//
//   interface User {
//     id: string;
//     email: string;
//     name: string;
//     role: UserRole;
//     events_access: string[];
//   }
// }
//
// declare module "next-auth/jwt" {
//   interface JWT {
//     role: UserRole;
//     events_access: string[];
//   }
// }

// -------------------------------------------
// Dispatch Types
// -------------------------------------------

export type DispatchStatus = "Pending" | "Ready" | "Dispatched" | "Delivered" | "RTO";

export type TrackingStatus = "In Transit" | "Delivered" | "RTO";

export interface DispatchItem {
  record_id: string;
  convocation_number: string;
  name: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  dispatch_status: DispatchStatus;
  tracking_number?: string;
  tracking_status?: TrackingStatus;
  dispatched_date?: string;
}

// -------------------------------------------
// Check-in Types
// -------------------------------------------

export interface CheckInResult {
  success: boolean;
  participant?: ParticipantRecord;
  already_checked_in?: boolean;
  checked_in_at?: string;
  error?: string;
}

// -------------------------------------------
// API Response Types
// -------------------------------------------

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  code?: string;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
    offset?: string;
  };
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  meta: {
    total: number;
    page: number;
    limit: number;
    hasMore: boolean;
    offset?: string;
  };
}

// -------------------------------------------
// Form Types
// -------------------------------------------

export interface AddressFormData {
  record_id: string;
  convocation_number: string;
  name_on_certificate: string;
  flat_door_block: string;
  area_locality: string;
  road_street?: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  attending_convocation: boolean;
}

export interface LookupResult {
  found: boolean;
  record?: ConvocationRecord;
  error?: string;
}

// -------------------------------------------
// Statistics Types
// -------------------------------------------

export interface ConvocationStats {
  total: number;
  addressSubmitted: number;
  addressPending: number;
  attendingConvocation: number;
  notAttendingConvocation: number;
  dispatchReady: number;
  dispatched: number;
  delivered: number;
  rto: number;
}

export interface EventStats {
  totalParticipants: number;
  checkedIn: number;
  badgesPrinted: number;
  certificatesGenerated: number;
}

export interface DashboardStats {
  totalEvents: number;
  activeEvents: number;
  totalMembers: number;
  pendingDispatch: number;
}

// -------------------------------------------
// Airtable Attachment Type
// -------------------------------------------

export interface AirtableAttachment {
  id: string;
  url: string;
  filename: string;
  size: number;
  type: string;
  width?: number;
  height?: number;
  thumbnails?: {
    small: { url: string; width: number; height: number };
    large: { url: string; width: number; height: number };
    full?: { url: string; width: number; height: number };
  };
}

// -------------------------------------------
// Email Types
// -------------------------------------------

export interface EmailRecipient {
  email: string;
  name?: string;
}

export interface EmailOptions {
  to: EmailRecipient[];
  subject: string;
  htmlBody: string;
  textBody?: string;
  replyTo?: EmailRecipient;
}

export interface DispatchEmailData {
  name: string;
  tracking_number: string;
  courier: string;
  dispatch_date: string;
  address: string;
  tracking_url: string;
}

export interface AddressFormEmailData {
  name: string;
  convocation_number: string;
  form_url: string;
}

// -------------------------------------------
// UI Component Types
// -------------------------------------------

export interface NavItem {
  title: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: string | number;
  children?: NavItem[];
}

export interface BreadcrumbItem {
  title: string;
  href?: string;
}

export interface TableColumn<T> {
  key: keyof T | string;
  label: string;
  sortable?: boolean;
  render?: (value: unknown, record: T) => React.ReactNode;
  className?: string;
}

export interface FilterOption {
  label: string;
  value: string;
}

export interface SortConfig {
  field: string;
  direction: "asc" | "desc";
}

// -------------------------------------------
// Print Types
// -------------------------------------------

export interface PrintConfig {
  printerType: "zebra" | "browser";
  printerName?: string;
  copies?: number;
}

export interface ZebraPrinter {
  name: string;
  uid: string;
  connection: string;
  deviceType: string;
  version: number;
  provider: string;
}

// -------------------------------------------
// Indian States (for dropdowns)
// -------------------------------------------

export const INDIAN_STATES = [
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Lakshadweep",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
] as const;

export type IndianState = typeof INDIAN_STATES[number];
