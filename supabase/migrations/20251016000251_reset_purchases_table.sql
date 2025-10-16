/*
  # Reset Purchases Table

  1. Changes
    - Drop existing purchases table if exists
    - Create fresh purchases table with correct schema
    - Add proper RLS policies for authenticated users
  
  2. Table Structure
    - `id` (uuid, primary key)
    - `user_id` (uuid, foreign key to auth.users)
    - `stripe_session_id` (text, unique)
    - `amount` (bigint)
    - `currency` (text)
    - `status` (text)
    - `created_at` (timestamp)
  
  3. Security
    - Enable RLS
    - Users can read their own purchases
    - Service role can insert purchases (via webhook)
*/

DROP TABLE IF EXISTS purchases CASCADE;

CREATE TABLE purchases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  stripe_session_id text UNIQUE NOT NULL,
  amount bigint NOT NULL,
  currency text NOT NULL,
  status text NOT NULL DEFAULT 'completed',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE purchases ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own purchases"
  ON purchases
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Service role can insert purchases"
  ON purchases
  FOR INSERT
  TO service_role
  WITH CHECK (true);