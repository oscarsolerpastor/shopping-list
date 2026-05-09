-- Shopping List Database Schema

CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  purchased BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read products
CREATE POLICY "Allow read" ON products FOR SELECT USING (true);

-- Allow anyone to insert products
CREATE POLICY "Allow insert" ON products FOR INSERT WITH CHECK (true);

-- Allow anyone to update products
CREATE POLICY "Allow update" ON products FOR UPDATE USING (true);

-- Allow anyone to delete products
CREATE POLICY "Allow delete" ON products FOR DELETE USING (true);

-- Trigger to update updated_at on row changes
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();