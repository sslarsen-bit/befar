// =============================================================
// Befar Database Types
// =============================================================
// These types mirror the Supabase schema. Once your project is live,
// replace this file by running:
//   npx supabase gen types typescript --project-id YOUR_PROJECT_ID > src/types/database.ts
// =============================================================

export type UserRole = 'customer' | 'contractor';
export type TradeType = 'rorlegger' | 'elektriker' | 'maler' | 'snekker' | 'flislegger' | 'totalleverandor' | 'annet';
export type SubscriptionPlan = 'starter' | 'pro';
export type SubscriptionStatus = 'active' | 'past_due' | 'cancelled' | 'trialing';
export type InspectionStatus = 'draft' | 'submitted' | 'analyzed' | 'quoted' | 'accepted' | 'declined' | 'expired';
export type JobType = 'bad' | 'kjokken' | 'elektrisk' | 'maling' | 'gulv' | 'tak' | 'fasade' | 'tilbygg' | 'annet';
export type QuestionInputType = 'yes_no_unknown' | 'single_choice' | 'multiple_choice' | 'text' | 'number';
export type PhotoCategory = 'ror_under_vask' | 'sikringsskap' | 'sluk' | 'gulv' | 'fliser' | 'vegg' | 'tak' | 'vindu' | 'oversikt' | 'annet';
export type QuoteStatus = 'draft' | 'sent' | 'viewed' | 'accepted' | 'declined' | 'expired';
export type NotificationChannel = 'in_app' | 'email' | 'sms';
export type NotificationStatus = 'pending' | 'sent' | 'failed';

export interface Profile {
  id: string;
  role: UserRole;
  full_name: string;
  phone: string | null;
  email: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface ContractorProfile {
  id: string;
  user_id: string;
  company_name: string;
  org_number: string | null;
  trades: TradeType[];
  service_area: string[] | null;
  bio: string | null;
  website: string | null;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface Subscription {
  id: string;
  contractor_id: string;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  monthly_price_nok: number;
  is_annual_binding: boolean;
  cases_used_this_month: number;
  cases_limit: number | null;
  current_period_start: string;
  current_period_end: string;
  created_at: string;
  updated_at: string;
}

export interface Inspection {
  id: string;
  customer_id: string;
  contractor_id: string | null;
  job_type: JobType;
  title: string;
  description: string | null;
  address_street: string | null;
  address_city: string | null;
  address_zip: string | null;
  status: InspectionStatus;
  ai_summary: string | null;
  ai_price_estimate_low: number | null;
  ai_price_estimate_high: number | null;
  ai_needs_physical_inspection: boolean | null;
  ai_analysis_completed_at: string | null;
  submitted_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Room {
  id: string;
  inspection_id: string;
  name: string;
  floor_plan_url: string | null;
  scan_data_url: string | null;
  width_cm: number | null;
  length_cm: number | null;
  height_cm: number | null;
  area_sqm: number | null;
  notes: string | null;
  created_at: string;
}

export interface QuestionTemplate {
  id: string;
  job_type: JobType;
  question_text: string;
  input_type: QuestionInputType;
  options: string[] | null;
  image_examples: string[] | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
}

export interface InspectionAnswer {
  id: string;
  inspection_id: string;
  question_id: string;
  answer_value: string | null;
  answer_json: Record<string, unknown> | null;
  created_at: string;
}

export interface InspectionPhoto {
  id: string;
  inspection_id: string;
  room_id: string | null;
  category: PhotoCategory;
  storage_path: string;
  url: string;
  caption: string | null;
  ai_description: string | null;
  ai_findings: Record<string, unknown> | null;
  sort_order: number;
  created_at: string;
}

export interface Quote {
  id: string;
  inspection_id: string;
  contractor_id: string;
  status: QuoteStatus;
  title: string;
  description: string | null;
  line_items: QuoteLineItem[];
  total_amount: number;
  valid_until: string | null;
  public_url: string | null;
  sent_at: string | null;
  viewed_at: string | null;
  responded_at: string | null;
  customer_note: string | null;
  created_at: string;
  updated_at: string;
}

export interface QuoteLineItem {
  description: string;
  amount: number;
}

export interface Message {
  id: string;
  inspection_id: string;
  sender_id: string;
  body: string;
  is_read: boolean;
  created_at: string;
}

export interface Notification {
  id: string;
  recipient_id: string;
  channel: NotificationChannel;
  subject: string | null;
  body: string;
  status: NotificationStatus;
  related_inspection_id: string | null;
  sent_at: string | null;
  created_at: string;
}

// =============================================================
// Supabase Database type (simplified)
// Replace with auto-generated version once project is live
// =============================================================

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Profile, 'id' | 'created_at'>>;
      };
      contractor_profiles: {
        Row: ContractorProfile;
        Insert: Omit<ContractorProfile, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<ContractorProfile, 'id' | 'created_at'>>;
      };
      subscriptions: {
        Row: Subscription;
        Insert: Omit<Subscription, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Subscription, 'id' | 'created_at'>>;
      };
      inspections: {
        Row: Inspection;
        Insert: Omit<Inspection, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Inspection, 'id' | 'created_at'>>;
      };
      rooms: {
        Row: Room;
        Insert: Omit<Room, 'id' | 'created_at'>;
        Update: Partial<Omit<Room, 'id' | 'created_at'>>;
      };
      question_templates: {
        Row: QuestionTemplate;
        Insert: Omit<QuestionTemplate, 'id' | 'created_at'>;
        Update: Partial<Omit<QuestionTemplate, 'id' | 'created_at'>>;
      };
      inspection_answers: {
        Row: InspectionAnswer;
        Insert: Omit<InspectionAnswer, 'id' | 'created_at'>;
        Update: Partial<Omit<InspectionAnswer, 'id' | 'created_at'>>;
      };
      inspection_photos: {
        Row: InspectionPhoto;
        Insert: Omit<InspectionPhoto, 'id' | 'created_at'>;
        Update: Partial<Omit<InspectionPhoto, 'id' | 'created_at'>>;
      };
      quotes: {
        Row: Quote;
        Insert: Omit<Quote, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Quote, 'id' | 'created_at'>>;
      };
      messages: {
        Row: Message;
        Insert: Omit<Message, 'id' | 'created_at'>;
        Update: Partial<Omit<Message, 'id' | 'created_at'>>;
      };
      notifications: {
        Row: Notification;
        Insert: Omit<Notification, 'id' | 'created_at'>;
        Update: Partial<Omit<Notification, 'id' | 'created_at'>>;
      };
    };
    Enums: {
      user_role: UserRole;
      trade_type: TradeType;
      subscription_plan: SubscriptionPlan;
      subscription_status: SubscriptionStatus;
      inspection_status: InspectionStatus;
      job_type: JobType;
      question_input_type: QuestionInputType;
      photo_category: PhotoCategory;
      quote_status: QuoteStatus;
      notification_channel: NotificationChannel;
      notification_status: NotificationStatus;
    };
  };
}
