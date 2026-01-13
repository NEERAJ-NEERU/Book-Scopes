-- Sample seed data for BookScope
-- Run this script to populate initial data

-- Navigation headings
INSERT INTO navigations (title, slug) VALUES
  ('Books', 'books'),
  ('Children\'s Books', 'childrens-books'),
  ('Educational', 'educational'),
  ('Biography', 'biography'),
  ('Fiction', 'fiction')
ON CONFLICT (slug) DO NOTHING;

-- Categories under Books navigation
INSERT INTO categories (navigation_id, title, slug, description, product_count) VALUES
  (1, 'Adventure', 'adventure', 'Adventure novels and stories', 150),
  (1, 'Romance', 'romance', 'Romantic fiction', 200),
  (1, 'Mystery', 'mystery', 'Mystery and thriller novels', 180),
  (1, 'Science Fiction', 'science-fiction', 'Sci-fi and futuristic novels', 120),
  (1, 'Fantasy', 'fantasy', 'Fantasy and magical worlds', 160)
ON CONFLICT (navigation_id, slug) DO NOTHING;

-- Categories under Fiction navigation
INSERT INTO categories (navigation_id, title, slug, description, product_count) VALUES
  (5, 'Literary', 'literary', 'Literary fiction', 100),
  (5, 'Contemporary', 'contemporary', 'Contemporary fiction', 120),
  (5, 'Historical', 'historical', 'Historical fiction', 110)
ON CONFLICT (navigation_id, slug) DO NOTHING;

-- Sample products
INSERT INTO products (source_id, title, price, currency, source_url, category_id) VALUES
  ('wob_001', 'The Great Gatsby', '8.99', 'GBP', 'https://www.worldofbooks.com/gatsby', 2),
  ('wob_002', 'To Kill a Mockingbird', '9.99', 'GBP', 'https://www.worldofbooks.com/mockingbird', 2),
  ('wob_003', 'Pride and Prejudice', '7.99', 'GBP', 'https://www.worldofbooks.com/pride', 2),
  ('wob_004', 'The Hobbit', '10.99', 'GBP', 'https://www.worldofbooks.com/hobbit', 5),
  ('wob_005', 'Dune', '12.99', 'GBP', 'https://www.worldofbooks.com/dune', 4),
  ('wob_006', 'Sherlock Holmes', '8.49', 'GBP', 'https://www.worldofbooks.com/sherlock', 3),
  ('wob_007', 'The Odyssey', '11.99', 'GBP', 'https://www.worldofbooks.com/odyssey', 1),
  ('wob_008', 'Harry Potter', '9.99', 'GBP', 'https://www.worldofbooks.com/harry-potter', 6)
ON CONFLICT (source_id) DO NOTHING;

-- Sample product details
INSERT INTO product_details (product_id, description, author, publisher, pages, language, ratings_avg, reviews_count) 
VALUES
  (1, 'A classic American novel of love and ambition', 'F. Scott Fitzgerald', 'Scribner', 180, 'English', 4.5, 500),
  (2, 'A gripping tale of justice and morality', 'Harper Lee', 'Lippincott', 320, 'English', 4.8, 1200),
  (3, 'A witty and romantic novel', 'Jane Austen', 'T. Egerton', 279, 'English', 4.7, 800),
  (4, 'An epic fantasy adventure', 'J.R.R. Tolkien', 'Allen & Unwin', 310, 'English', 4.6, 2000)
ON CONFLICT (product_id) DO NOTHING;

-- Sample reviews
INSERT INTO reviews (product_id, author, rating, text, helpful) VALUES
  (1, 'Alice Johnson', 5, 'An absolute masterpiece! Fitzgerald captures the essence of the Jazz Age perfectly.', 45),
  (1, 'Bob Smith', 4, 'Great story, though dense at times. Still a must-read.', 32),
  (2, 'Carol White', 5, 'Incredibly powerful and moving. Every word matters.', 120),
  (3, 'David Brown', 5, 'Witty, charming, and utterly delightful. Pure enjoyment.', 85),
  (4, 'Emma Wilson', 5, 'An epic fantasy that holds up to modern standards. Highly recommended!', 200);
