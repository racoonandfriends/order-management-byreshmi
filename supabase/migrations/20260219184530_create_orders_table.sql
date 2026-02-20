/*
  # Create orders table for Reshmi order management

  1. New Tables
    - `orders`
      - `id` (uuid, primary key) - Unique identifier for each order
      - `order_number` (text, unique) - Order number in format BR-YYYYMMDD-XXX
      - `customer_name` (text) - Customer's name
      - `phone` (text) - Customer's phone number
      - `email` (text) - Customer's email address
      - `date` (text) - Order date
      - `product_type` (text) - Type of product (Soulwear – Cuff or Dead Gorgeous – Skulptur)
      - `series` (text) - Product series
      - `series_other` (text, optional) - Custom series name if "Annat…" selected
      - `size` (text) - Product size
      - `size_other` (text, optional) - Custom size if "Annat…" selected
      - `wrist_size` (numeric, optional) - Wrist size in cm for cuffs
      - `opening` (numeric, optional) - Opening size in cm for cuffs
      - `display_needed` (boolean) - Whether display is needed
      - `display_color` (text, optional) - Color of display base
      - `display_color_other` (text, optional) - Custom display color if "Annat…" selected
      - `notes` (text, optional) - Order notes
      - `price` (numeric) - Order price in SEK
      - `deposit` (numeric) - Deposit amount in SEK
      - `delivery_date` (text) - Expected delivery date
      - `status` (text) - Order status (Ny, I produktion, Klar, Levererad)
      - `created_at` (timestamptz) - Timestamp when order was created
      - `updated_at` (timestamptz) - Timestamp when order was last updated

  2. Security
    - Enable RLS on `orders` table
    - Add policy for public access (since no authentication system is implemented)
    - All users can read, insert, update, and delete orders

  3. Indexes
    - Index on order_number for fast lookups
    - Index on created_at for sorting by date
*/

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text UNIQUE NOT NULL,
  customer_name text NOT NULL,
  phone text DEFAULT '',
  email text DEFAULT '',
  date text NOT NULL,
  product_type text NOT NULL,
  series text NOT NULL,
  series_other text,
  size text NOT NULL,
  size_other text,
  wrist_size numeric,
  opening numeric,
  display_needed boolean DEFAULT false,
  display_color text,
  display_color_other text,
  notes text,
  price numeric DEFAULT 0,
  deposit numeric DEFAULT 0,
  delivery_date text DEFAULT '',
  status text DEFAULT 'Ny',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (no authentication required)
-- Note: In production, you should implement proper authentication
CREATE POLICY "Allow public read access to orders"
  ON orders
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert access to orders"
  ON orders
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public update access to orders"
  ON orders
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete access to orders"
  ON orders
  FOR DELETE
  TO anon
  USING (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_orders_order_number ON orders(order_number);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
