-- Run in phpMyAdmin after creating database `travel_website`
-- Or: Import this file into database travel_website

CREATE TABLE IF NOT EXISTS destinations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  slug VARCHAR(160) NOT NULL UNIQUE,
  region VARCHAR(80) NOT NULL,
  category VARCHAR(80) NOT NULL,
  short_description TEXT,
  full_description TEXT,
  image_url VARCHAR(255),
  map_embed_url VARCHAR(800),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS packages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  destination_id INT,
  title VARCHAR(200) NOT NULL,
  price DECIMAL(10,2),
  duration_days INT,
  description TEXT,
  FOREIGN KEY (destination_id) REFERENCES destinations(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS inquiries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(40),
  package_or_destination VARCHAR(200),
  travel_date DATE,
  guests INT DEFAULT 1,
  message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO destinations (name, slug, region, category, short_description, full_description, image_url, map_embed_url) VALUES
('Palawan', 'palawan', 'Luzon', 'Beach', 'Limestone cliffs, lagoons, and world-class diving.', 'Palawan stretches from Mindoro to Borneo. El Nido and Coron offer island hopping, hidden lagoons, and vibrant coral reefs. Perfect for beach lovers and adventurers alike.', 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4005091.465742877!2d118.012489!3d9.831165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33a53bf2a5c255bf%3A0x4c112cd15d8321cc!2sPalawan!5e0!3m2!1sen!2sph!4v1'),
('Baguio', 'baguio', 'Luzon', 'Mountain', 'Cool weather, parks, and art-filled sessions road.', 'Baguio City sits in the Cordillera mountains. Visit Burnham Park, Mines View, and the night market. Ideal for families and couples seeking a refreshing escape from lowland heat.', 'https://images.unsplash.com/photo-1596422847653-1385cc40f94d?w=800', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d245656.9045834744!2d120.4470906!3d16.3833914!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3391a1682b21ffb7%3A0x27cd3056ae56a95a!2sBaguio%20City%2C%20Benguet!5e0!3m2!1sen!2sph!4v1'),
('Siargao', 'siargao', 'Mindanao', 'Adventure', 'Surf capital of the Philippines with mangrove tours.', 'Siargao is famous for Cloud 9 surf break, palm-lined roads, and island hopping to Sohoton Cove and Naked Island. Great for surfers and nature enthusiasts.', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125000!2d126.05!3d9.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3303a3c5b0b0b0b0%3A0x0!2sSiargao%20Island!5e0!3m2!1sen!2sph!4v1'),
('Batanes', 'batanes', 'Luzon', 'Culture', 'Rolling hills, stone houses, and dramatic coastlines.', 'The northernmost province offers Ivatan heritage, Marlboro Hills, and lighthouses. A slower pace and stunning landscapes for photographers and culture seekers.', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d600000!2d121.97!3d20.45!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x347be141272e3f37%3A0x0!2sBatanes!5e0!3m2!1sen!2sph!4v1');

INSERT INTO packages (destination_id, title, price, duration_days, description) VALUES
(1, 'Palawan Island Hopper', 12999.00, 4, 'El Nido tours, shared transfers, and eco-friendly boat trips.'),
(1, 'Coron Wreck & Reef', 14950.00, 3, 'Dive sites, Kayangan Lake, and Twin Lagoon with guide.'),
(2, 'Baguio Weekend Escape', 4500.00, 2, 'Hotel near Session Road, breakfast, and city tour.'),
(3, 'Siargao Surf Camp', 8999.00, 5, 'Lessons, board rental, and island hopping add-on.'),
(4, 'Batanes Heritage Trail', 18500.00, 4, 'Small-group tour, homestay option, and airport transfers.');
