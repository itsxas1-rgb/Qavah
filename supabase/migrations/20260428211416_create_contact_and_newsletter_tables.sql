/*
  # Create contact submissions and newsletter subscriptions tables

  1. New Tables
    - `contact_submissions`
      - `id` (uuid, primary key)
      - `name` (text, not null)
      - `organisation` (text, default '')
      - `email` (text, not null)
      - `phone` (text, default '')
      - `area_of_interest` (text, default '')
      - `message` (text, not null)
      - `created_at` (timestamptz, default now())
    - `newsletter_subscriptions`
      - `id` (uuid, primary key)
      - `email` (text, unique, not null)
      - `created_at` (timestamptz, default now())

  2. Security
    - Enable RLS on both tables
    - Allow anonymous inserts for both tables (public contact form and newsletter signup)
    - No read/update/delete access from client (admin-only via dashboard)
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  organisation text DEFAULT '',
  email text NOT NULL,
  phone text DEFAULT '',
  area_of_interest text DEFAULT '',
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous contact form submissions"
  ON contact_submissions FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE TABLE IF NOT EXISTS newsletter_subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE newsletter_subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous newsletter signups"
  ON newsletter_subscriptions FOR INSERT
  TO anon
  WITH CHECK (true);
