/*
  # Website Building Services E-commerce Schema

  1. New Tables
    - `service_packages`
      - `id` (uuid, primary key)
      - `name` (text) - Package name (e.g., "Starter", "Professional", "Enterprise")
      - `description` (text) - Package description
      - `price` (numeric) - Package price
      - `features` (jsonb) - Array of features included
      - `turnaround_days` (integer) - Estimated completion time
      - `is_popular` (boolean) - Highlight as popular choice
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `portfolio_items`
      - `id` (uuid, primary key)
      - `title` (text) - Project title
      - `description` (text) - Project description
      - `image_url` (text) - Project screenshot/image
      - `client_name` (text) - Client company name
      - `project_url` (text) - Live website URL
      - `category` (text) - Industry/category
      - `featured` (boolean) - Feature on homepage
      - `created_at` (timestamptz)
    
    - `quote_requests`
      - `id` (uuid, primary key)
      - `company_name` (text) - Requesting company name
      - `contact_name` (text) - Contact person name
      - `email` (text) - Contact email
      - `phone` (text) - Contact phone
      - `package_id` (uuid, foreign key) - Selected package
      - `message` (text) - Additional requirements
      - `status` (text) - Quote status (pending, contacted, converted)
      - `created_at` (timestamptz)
  
  2. Security
    - Enable RLS on all tables
    - Public read access for service_packages and portfolio_items
    - Authenticated insert for quote_requests
*/

-- Service Packages Table
CREATE TABLE IF NOT EXISTS service_packages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  price numeric NOT NULL,
  features jsonb DEFAULT '[]'::jsonb,
  turnaround_days integer DEFAULT 14,
  is_popular boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE service_packages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view service packages"
  ON service_packages FOR SELECT
  USING (true);

-- Portfolio Items Table
CREATE TABLE IF NOT EXISTS portfolio_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  image_url text NOT NULL,
  client_name text NOT NULL,
  project_url text,
  category text NOT NULL,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE portfolio_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view portfolio items"
  ON portfolio_items FOR SELECT
  USING (true);

-- Quote Requests Table
CREATE TABLE IF NOT EXISTS quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name text NOT NULL,
  contact_name text NOT NULL,
  email text NOT NULL,
  phone text,
  package_id uuid REFERENCES service_packages(id),
  message text,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit quote requests"
  ON quote_requests FOR INSERT
  WITH CHECK (true);

-- Insert sample service packages
INSERT INTO service_packages (name, description, price, features, turnaround_days, is_popular) VALUES
  ('Starter', 'Perfect for small businesses getting online', 2999, '["5-page responsive website", "Mobile-optimized design", "Contact form integration", "Basic SEO setup", "1 month support"]'::jsonb, 10, false),
  ('Professional', 'Ideal for growing companies', 5999, '["10-page responsive website", "Custom design", "Content management system", "Advanced SEO optimization", "E-commerce integration", "3 months support", "Analytics setup"]'::jsonb, 21, true),
  ('Enterprise', 'Complete solution for large organizations', 12999, '["Unlimited pages", "Custom web application", "Advanced functionality", "API integrations", "Database architecture", "6 months support", "Performance optimization", "Security audit", "Training sessions"]'::jsonb, 45, false);

-- Insert sample portfolio items
INSERT INTO portfolio_items (title, description, image_url, client_name, project_url, category, featured) VALUES
  ('Modern E-commerce Platform', 'Full-featured online store with payment processing and inventory management', 'https://images.pexels.com/photos/4050287/pexels-photo-4050287.jpeg?auto=compress&cs=tinysrgb&w=800', 'TechStyle Co', 'https://example.com', 'E-commerce', true),
  ('Corporate Website Redesign', 'Professional corporate website with CMS and blog functionality', 'https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=800', 'Global Finance Inc', 'https://example.com', 'Corporate', true),
  ('Restaurant Booking System', 'Custom reservation system with real-time availability', 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800', 'Bella Vista Restaurant', 'https://example.com', 'Hospitality', false),
  ('Healthcare Portal', 'Patient portal with appointment scheduling and records access', 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=800', 'MediCare Plus', 'https://example.com', 'Healthcare', true);