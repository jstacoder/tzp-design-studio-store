import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface ServicePackage {
  id: string;
  name: string;
  description: string;
  price: number;
  features: string[];
  turnaround_days: number;
  is_popular: boolean;
  created_at: string;
  updated_at: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  image_url: string;
  client_name: string;
  project_url: string | null;
  category: string;
  featured: boolean;
  created_at: string;
}

export interface QuoteRequest {
  company_name: string;
  contact_name: string;
  email: string;
  phone?: string;
  package_id?: string;
  message?: string;
}
