-- ============================================================
-- GlamStore - Women's Fashion E-Commerce
-- Supabase Database Migration Script
-- Run this in Supabase SQL Editor (https://supabase.com/dashboard)
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── Categories Table ─────────────────────────────────────

CREATE TABLE IF NOT EXISTS categories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ─── Products Table ───────────────────────────────────────

CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  description TEXT NOT NULL DEFAULT '',
  price NUMERIC(10,2) NOT NULL,
  original_price NUMERIC(10,2),
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  images TEXT[] DEFAULT '{}',
  sizes TEXT[] DEFAULT '{}',
  colors TEXT[] DEFAULT '{}',
  in_stock BOOLEAN DEFAULT TRUE,
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ─── Indexes ──────────────────────────────────────────────

CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_featured ON products(featured);
CREATE INDEX idx_products_in_stock ON products(in_stock);
CREATE INDEX idx_categories_slug ON categories(slug);

-- ─── Row Level Security (RLS) ─────────────────────────────

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Public read access for everyone
CREATE POLICY "Allow public read access on categories"
  ON categories FOR SELECT
  USING (true);

CREATE POLICY "Allow public read access on products"
  ON products FOR SELECT
  USING (true);

-- Authenticated users (admin) can do everything
CREATE POLICY "Allow authenticated insert on categories"
  ON categories FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated update on categories"
  ON categories FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated delete on categories"
  ON categories FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated insert on products"
  ON products FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated update on products"
  ON products FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated delete on products"
  ON products FOR DELETE
  TO authenticated
  USING (true);

-- ─── Sample Data ──────────────────────────────────────────

INSERT INTO categories (name, slug, description, image_url) VALUES
  ('Dresses', 'dresses', 'Beautiful dresses for every occasion — casual, party, and formal wear.', 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600'),
  ('Tops', 'tops', 'Trendy tops, blouses, and shirts for everyday style.', 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600'),
  ('Ethnic Wear', 'ethnic-wear', 'Traditional and modern ethnic wear — sarees, kurtis, and lehengas.', 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600'),
  ('Accessories', 'accessories', 'Complete your look with bags, jewelry, scarves, and more.', 'https://images.unsplash.com/photo-1611923134239-b0120e223b6b?w=600'),
  ('Beauty', 'beauty', 'Skincare, makeup, and beauty essentials for a flawless look.', 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600'),
  ('Footwear', 'footwear', 'Heels, flats, sneakers, and sandals for every occasion.', 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600');

INSERT INTO products (name, slug, description, price, original_price, category_id, images, sizes, colors, in_stock, featured) VALUES
  (
    'Floral Maxi Dress',
    'floral-maxi-dress',
    'A stunning floral maxi dress perfect for summer outings and beach vacations. Made with breathable cotton blend fabric featuring a beautiful floral print. Features a flattering A-line silhouette with adjustable spaghetti straps.',
    1499,
    2499,
    (SELECT id FROM categories WHERE slug = 'dresses'),
    ARRAY['https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600', 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600'],
    ARRAY['S', 'M', 'L', 'XL'],
    ARRAY['Red', 'Blue', 'Pink'],
    true,
    true
  ),
  (
    'Elegant Evening Gown',
    'elegant-evening-gown',
    'A breathtaking evening gown for special occasions. Features a sweetheart neckline, fitted bodice, and flowing floor-length skirt. Perfect for weddings, parties, and formal events.',
    3999,
    5999,
    (SELECT id FROM categories WHERE slug = 'dresses'),
    ARRAY['https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600'],
    ARRAY['S', 'M', 'L'],
    ARRAY['Black', 'Navy', 'Wine'],
    true,
    true
  ),
  (
    'Casual Cotton Top',
    'casual-cotton-top',
    'A comfortable and stylish cotton top for everyday wear. Features a relaxed fit with a crew neckline. Pair with jeans or skirts for a chic casual look.',
    599,
    899,
    (SELECT id FROM categories WHERE slug = 'tops'),
    ARRAY['https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600', 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600'],
    ARRAY['XS', 'S', 'M', 'L', 'XL'],
    ARRAY['White', 'Black', 'Pink', 'Yellow'],
    true,
    true
  ),
  (
    'Silk Saree - Royal Blue',
    'silk-saree-royal-blue',
    'A gorgeous royal blue silk saree with intricate gold zari border. Perfect for weddings, festivals, and special occasions. Comes with a matching blouse piece.',
    4999,
    7999,
    (SELECT id FROM categories WHERE slug = 'ethnic-wear'),
    ARRAY['https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600'],
    ARRAY['Free Size'],
    ARRAY['Royal Blue', 'Maroon', 'Green'],
    true,
    true
  ),
  (
    'Designer Kurti Set',
    'designer-kurti-set',
    'A beautiful designer kurti set with palazzo pants. Features hand-embroidered patterns and a contemporary cut. Perfect for festivals, office wear, and casual outings.',
    1299,
    1999,
    (SELECT id FROM categories WHERE slug = 'ethnic-wear'),
    ARRAY['https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600'],
    ARRAY['S', 'M', 'L', 'XL', 'XXL'],
    ARRAY['Pink', 'Yellow', 'Green'],
    true,
    true
  ),
  (
    'Leather Handbag - Classic',
    'leather-handbag-classic',
    'A premium faux leather handbag with a timeless design. Features multiple compartments, a detachable shoulder strap, and gold-tone hardware. Spacious enough for daily essentials.',
    1799,
    2999,
    (SELECT id FROM categories WHERE slug = 'accessories'),
    ARRAY['https://images.unsplash.com/photo-1611923134239-b0120e223b6b?w=600'],
    ARRAY['One Size'],
    ARRAY['Black', 'Brown', 'Tan'],
    true,
    true
  ),
  (
    'Pearl Earring Set',
    'pearl-earring-set',
    'An elegant set of pearl earrings featuring freshwater pearls with gold-plated settings. Set includes 3 pairs — studs, drops, and hoops. Perfect for both everyday and special occasions.',
    499,
    799,
    (SELECT id FROM categories WHERE slug = 'accessories'),
    ARRAY['https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600'],
    ARRAY['One Size'],
    ARRAY['Gold', 'Silver'],
    true,
    false
  ),
  (
    'Matte Lipstick Collection',
    'matte-lipstick-collection',
    'A luxurious collection of 6 matte lipsticks in trending shades. Long-lasting formula that stays up to 12 hours. Enriched with vitamin E for soft, nourished lips.',
    899,
    1499,
    (SELECT id FROM categories WHERE slug = 'beauty'),
    ARRAY['https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600'],
    ARRAY['One Size'],
    ARRAY['Multi-shade'],
    true,
    true
  ),
  (
    'Block Heel Sandals',
    'block-heel-sandals',
    'Comfortable block heel sandals with a cushioned insole. Features an adjustable ankle strap and a 3-inch heel. Perfect for work, parties, and everyday wear.',
    1299,
    1799,
    (SELECT id FROM categories WHERE slug = 'footwear'),
    ARRAY['https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600'],
    ARRAY['36', '37', '38', '39', '40'],
    ARRAY['Black', 'Nude', 'Red'],
    true,
    false
  ),
  (
    'Peplum Blouse',
    'peplum-blouse',
    'A chic peplum blouse with a flattering waistline. Made from premium georgette fabric with a smooth satin lining. Perfect for office wear and semi-formal occasions.',
    899,
    1299,
    (SELECT id FROM categories WHERE slug = 'tops'),
    ARRAY['https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600'],
    ARRAY['XS', 'S', 'M', 'L'],
    ARRAY['White', 'Black', 'Blush Pink'],
    true,
    false
  );

-- ============================================================
-- DONE! Your database is ready.
-- Now create an admin user via Supabase Auth:
-- Go to Authentication > Users > Add User
-- ============================================================
