-- =============================================
-- LUXESCENT Perfume Shop - Supabase Database Schema
-- Run this in Supabase SQL Editor: Dashboard > SQL Editor > New Query
-- =============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- PRODUCTS TABLE
-- =============================================
CREATE TABLE products (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  price INTEGER NOT NULL,
  original_price INTEGER NOT NULL,
  discount_percent INTEGER DEFAULT 0,
  description TEXT,
  short_description TEXT,
  category TEXT NOT NULL CHECK (category IN ('men', 'women', 'unisex', 'luxury')),
  fragrance_type TEXT NOT NULL CHECK (fragrance_type IN ('woody', 'floral', 'citrus', 'oriental', 'fresh', 'aquatic')),
  top_notes TEXT[] DEFAULT '{}',
  middle_notes TEXT[] DEFAULT '{}',
  base_notes TEXT[] DEFAULT '{}',
  size_ml INTEGER DEFAULT 100,
  images TEXT[] DEFAULT '{}',
  rating DECIMAL(2,1) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  is_new BOOLEAN DEFAULT false,
  is_bestseller BOOLEAN DEFAULT false,
  in_stock BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- REVIEWS TABLE
-- =============================================
CREATE TABLE reviews (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  customer_name TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- ORDERS TABLE (for tracking WhatsApp orders)
-- =============================================
CREATE TABLE orders (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  customer_name TEXT,
  customer_phone TEXT,
  items JSONB NOT NULL,
  total INTEGER NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- COUPONS TABLE
-- =============================================
CREATE TABLE coupons (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  description TEXT,
  discount_percent INTEGER NOT NULL,
  min_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- ROW LEVEL SECURITY (RLS)
-- =============================================

-- Enable RLS on all tables
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE coupons ENABLE ROW LEVEL SECURITY;

-- Products: Anyone can read, only authenticated users (admin) can write
CREATE POLICY "Products are viewable by everyone" ON products FOR SELECT USING (true);
CREATE POLICY "Products are editable by authenticated users" ON products FOR ALL USING (auth.role() = 'authenticated');

-- Reviews: Anyone can read, anyone can insert (for now)
CREATE POLICY "Reviews are viewable by everyone" ON reviews FOR SELECT USING (true);
CREATE POLICY "Reviews can be created by anyone" ON reviews FOR INSERT WITH CHECK (true);

-- Orders: Only authenticated users can view and manage
CREATE POLICY "Orders are viewable by authenticated users" ON orders FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Orders can be created by anyone" ON orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Orders are editable by authenticated users" ON orders FOR UPDATE USING (auth.role() = 'authenticated');

-- Coupons: Anyone can read active coupons
CREATE POLICY "Active coupons are viewable by everyone" ON coupons FOR SELECT USING (is_active = true);
CREATE POLICY "Coupons are editable by authenticated users" ON coupons FOR ALL USING (auth.role() = 'authenticated');

-- =============================================
-- INSERT DUMMY DATA
-- =============================================

INSERT INTO products (name, brand, price, original_price, discount_percent, description, short_description, category, fragrance_type, top_notes, middle_notes, base_notes, size_ml, images, rating, review_count, is_new, is_bestseller) VALUES
('Midnight Oud Royale', 'Maison Lumière', 2499, 3499, 29, 'An opulent blend of rare Oud wood and Damascus rose.', 'Opulent oud and Damascus rose for the bold and refined.', 'luxury', 'oriental', ARRAY['Saffron', 'Bergamot', 'Pink Pepper'], ARRAY['Oud Wood', 'Damascus Rose', 'Jasmine'], ARRAY['Amber', 'White Musk', 'Sandalwood'], 100, ARRAY['https://images.unsplash.com/photo-1541643600914-78b084683601?w=800'], 4.8, 124, false, true),
('Velvet Bloom', 'Rosière Paris', 1899, 1899, 0, 'A captivating floral fragrance that celebrates femininity.', 'Captivating florals celebrating modern femininity.', 'women', 'floral', ARRAY['Peony', 'Pear', 'Lychee'], ARRAY['Turkish Rose', 'Lily of the Valley', 'Magnolia'], ARRAY['Cashmere Wood', 'Vanilla', 'White Amber'], 75, ARRAY['https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=800'], 4.6, 89, true, false),
('Coastal Drift', 'Acqua Naturale', 1299, 1599, 19, 'Inspired by the Mediterranean coast at dawn.', 'Mediterranean freshness for effortless everyday style.', 'unisex', 'aquatic', ARRAY['Sea Salt', 'Lemon', 'Green Apple'], ARRAY['Lavender', 'Marine Accord', 'Geranium'], ARRAY['Driftwood', 'White Musk', 'Ambergris'], 100, ARRAY['https://images.unsplash.com/photo-1594035910387-fbed3dd6547d?w=800'], 4.5, 156, false, true),
('Noir Gentleman', 'House of Creed', 3299, 3299, 0, 'A sophisticated woody fragrance for the modern gentleman.', 'Sophisticated woody leather for the modern gentleman.', 'men', 'woody', ARRAY['Green Apple', 'Cardamom', 'Juniper Berry'], ARRAY['Iris', 'Leather', 'Violet Leaf'], ARRAY['Vetiver', 'Cedar', 'Tonka Bean'], 100, ARRAY['https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800'], 4.9, 201, false, true),
('Citrus Soleil', 'Acqua Naturale', 999, 1299, 23, 'A vibrant burst of sunshine in a bottle.', 'Vibrant citrus energy for bright, active days.', 'unisex', 'citrus', ARRAY['Italian Lemon', 'Blood Orange', 'Grapefruit'], ARRAY['Basil', 'White Tea', 'Neroli'], ARRAY['Cedarwood', 'Light Musk', 'Vetiver'], 50, ARRAY['https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800'], 4.3, 78, true, false),
('Amber Mystique', 'Maison Lumière', 2799, 3199, 13, 'A mesmerizing oriental fragrance.', 'Mesmerizing amber and spice for unforgettable evenings.', 'luxury', 'oriental', ARRAY['Cinnamon', 'Mandarin', 'Star Anise'], ARRAY['Amber', 'Frankincense', 'Saffron'], ARRAY['Benzoin', 'Patchouli', 'Vanilla'], 100, ARRAY['https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=800'], 4.7, 93, false, false),
('Fresh Linen Breeze', 'Acqua Naturale', 899, 899, 0, 'Clean, fresh, and effortlessly elegant.', 'Clean and crisp freshness for everyday elegance.', 'unisex', 'fresh', ARRAY['Aldehydes', 'Bergamot', 'White Peach'], ARRAY['White Rose', 'Lily', 'Cotton Flower'], ARRAY['Clean Musk', 'Cedarwood', 'Cashmeran'], 50, ARRAY['https://images.unsplash.com/photo-1595425964272-fc617fa15e80?w=800'], 4.4, 112, false, true),
('Rose Imperiale', 'Rosière Paris', 3999, 4999, 20, 'The queen of roses in perfumery.', 'Regal Grasse rose for the most special occasions.', 'luxury', 'floral', ARRAY['Raspberry', 'Saffron', 'Pink Pepper'], ARRAY['Grasse Rose Absolute', 'Peony', 'Geranium'], ARRAY['Oud', 'Musk', 'Amberwood'], 75, ARRAY['https://images.unsplash.com/photo-1557170334-a9632e77c6e4?w=800'], 4.9, 67, true, false),
('Timber & Smoke', 'House of Creed', 1799, 1799, 0, 'A bold woody fragrance inspired by evenings by the fireplace.', 'Bold smoky woods for rugged sophistication.', 'men', 'woody', ARRAY['Birch', 'Black Pepper', 'Elemi'], ARRAY['Guaiac Wood', 'Labdanum', 'Clary Sage'], ARRAY['Oud', 'Tobacco Leaf', 'Vanilla'], 100, ARRAY['https://images.unsplash.com/photo-1594035910387-fbed3dd6547d?w=800'], 4.6, 145, false, true),
('Jasmine Whisper', 'Rosière Paris', 1499, 1499, 0, 'A delicate and romantic floral fragrance.', 'Delicate night-blooming jasmine, whisper-soft yet unforgettable.', 'women', 'floral', ARRAY['Dewy Greens', 'Pear Blossom', 'Bergamot'], ARRAY['Sambac Jasmine', 'Tuberose', 'Ylang Ylang'], ARRAY['White Sandalwood', 'Skin Musk', 'Cedarwood'], 50, ARRAY['https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=800'], 4.5, 98, false, false),
('Bleu Intense', 'House of Creed', 2199, 2599, 15, 'A magnetic fresh-woody fragrance.', 'Magnetic fresh-woody blend, versatile and modern.', 'men', 'fresh', ARRAY['Mint', 'Ginger', 'Citron'], ARRAY['Lavender', 'Geranium', 'Nutmeg'], ARRAY['Incense', 'Amber', 'Cedar'], 100, ARRAY['https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800'], 4.7, 178, true, true),
('Orchid Noir', 'Maison Lumière', 2999, 3499, 14, 'A dark and seductive floral-oriental masterpiece.', 'Dark and seductive black orchid for daring souls.', 'women', 'oriental', ARRAY['Black Orchid', 'Dark Chocolate', 'Bergamot'], ARRAY['Black Truffle', 'Ylang Ylang', 'Jasmine'], ARRAY['Patchouli', 'Vanilla', 'Dark Amber'], 75, ARRAY['https://images.unsplash.com/photo-1557170334-a9632e77c6e4?w=800'], 4.8, 86, false, false);

-- Insert dummy reviews
INSERT INTO reviews (product_id, customer_name, rating, comment) VALUES
((SELECT id FROM products WHERE name = 'Midnight Oud Royale' LIMIT 1), 'Rahul S.', 5, 'Absolutely stunning fragrance! The oud is rich without being overwhelming.'),
((SELECT id FROM products WHERE name = 'Midnight Oud Royale' LIMIT 1), 'Priya M.', 5, 'Bought this for my husband and we both love it. Lasts all day.'),
((SELECT id FROM products WHERE name = 'Noir Gentleman' LIMIT 1), 'Vikram J.', 5, 'The best woody fragrance I own. Pure class.'),
((SELECT id FROM products WHERE name = 'Coastal Drift' LIMIT 1), 'Arjun D.', 5, 'Perfect for Indian summers! Fresh and clean.');

-- Insert coupons
INSERT INTO coupons (code, description, discount_percent, min_order) VALUES
('WELCOME20', 'Get 20% off on your first order', 20, 999),
('LUXURY15', 'Flat 15% off on Luxury Collection', 15, 2499),
('BUNDLE10', 'Buy 2 get 10% off on all products', 10, 1999);

-- =============================================
-- INDEXES for better query performance
-- =============================================
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_fragrance_type ON products(fragrance_type);
CREATE INDEX idx_products_price ON products(price);
CREATE INDEX idx_products_is_new ON products(is_new);
CREATE INDEX idx_products_is_bestseller ON products(is_bestseller);
CREATE INDEX idx_reviews_product_id ON reviews(product_id);
CREATE INDEX idx_orders_status ON orders(status);
