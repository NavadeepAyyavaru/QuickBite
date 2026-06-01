-- ==========================================================
-- Savour Premium Food Delivery App - MySQL Seed Script
-- ==========================================================

CREATE DATABASE IF NOT EXISTS demoDatabase;
USE demoDatabase;

-- Disable foreign key checks for clean teardown
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS menu_items;
DROP TABLE IF EXISTS restaurants;
SET FOREIGN_KEY_CHECKS = 1;

-- 1. Create Restaurants Table
CREATE TABLE restaurants (
    id INT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    cuisine VARCHAR(100) NOT NULL,
    rating DOUBLE NOT NULL,
    address VARCHAR(255),
    is_open BOOLEAN DEFAULT TRUE,
    phone VARCHAR(50)
);

-- 2. Create Menu Items Table
CREATE TABLE menu_items (
    id INT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL,
    is_spicy BOOLEAN DEFAULT FALSE,
    available BOOLEAN DEFAULT TRUE,
    description TEXT,
    price DOUBLE NOT NULL,
    restaurant_id INT NOT NULL,
    image_url VARCHAR(1000),
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE
);

-- 3. Seed Restaurants Data
INSERT INTO restaurants (id, name, cuisine, rating, address, is_open, phone) VALUES
(1, 'The Gold Spice', 'Indian', 4.8, 'Banjara Hills, Hyderabad', TRUE, '+91 98765 43210'),
(2, 'Bella Italia', 'Italian', 4.7, 'Jubilee Hills, Hyderabad', TRUE, '+91 98765 43211'),
(3, 'Golden Dragon', 'Chinese', 4.5, 'Gachibowli, Hyderabad', TRUE, '+91 98765 43212'),
(4, 'Taco Loco', 'Mexican', 4.4, 'Madhapur, Hyderabad', FALSE, '+91 98765 43213'),
(5, 'Burger Bistro', 'American', 4.6, 'HITEC City, Hyderabad', TRUE, '+91 98765 43214'),
(6, 'Sakura Sushi', 'Japanese', 4.9, 'Kondapur, Hyderabad', TRUE, '+91 98765 43215');

-- 4. Seed Menu Items Data (with high-quality Unsplash image URLs)
INSERT INTO menu_items (id, name, category, is_spicy, available, description, price, restaurant_id, image_url) VALUES
-- The Gold Spice (Restaurant 1)
(101, 'Butter Chicken', 'MAIN', FALSE, TRUE, 'Tandoori chicken pieces cooked in a rich, creamy, buttery tomato sauce.', 380.00, 1, 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&auto=format&fit=crop&q=60'),
(102, 'Garlic Naan', 'STARTER', FALSE, TRUE, 'Soft, leavened flatbread topped with minced garlic and butter.', 90.00, 1, 'https://images.unsplash.com/photo-1601050690597-df056fb49785?w=500&auto=format&fit=crop&q=60'),
(103, 'Paneer Tikka', 'STARTER', TRUE, TRUE, 'Marinated cottage cheese cubes grilled to perfection in a clay oven.', 280.00, 1, 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500&auto=format&fit=crop&q=60'),
(104, 'Gulab Jamun', 'DESSERT', FALSE, TRUE, 'Warm, sweet milk-solid dumplings soaked in cardamom-flavored sugar syrup.', 120.00, 1, 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500&auto=format&fit=crop&q=60'),
(105, 'Mango Lassi', 'DRINK', FALSE, TRUE, 'Chilled yogurt beverage blended with sweet mango pulp and cardamom.', 150.00, 1, 'https://images.unsplash.com/photo-1546173159-315724a31696?w=500&auto=format&fit=crop&q=60'),

-- Bella Italia (Restaurant 2)
(201, 'Margherita Pizza', 'MAIN', FALSE, TRUE, 'Classic Neapolitan pizza topped with rich tomato sauce, fresh mozzarella, and basil.', 420.00, 2, 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=500&auto=format&fit=crop&q=60'),
(202, 'Fettuccine Alfredo', 'MAIN', FALSE, TRUE, 'Tender fettuccine tossed in a rich, creamy parmesan butter sauce.', 460.00, 2, 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=500&auto=format&fit=crop&q=60'),
(203, 'Bruschetta', 'STARTER', FALSE, TRUE, 'Toasted garlic bread topped with chopped tomatoes, basil, and balsamic glaze.', 220.00, 2, 'https://images.unsplash.com/photo-1572656631137-7935297eff55?w=500&auto=format&fit=crop&q=60'),
(204, 'Tiramisu', 'DESSERT', FALSE, TRUE, 'Traditional Italian dessert made with coffee-soaked ladyfingers and mascarpone.', 250.00, 2, 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&auto=format&fit=crop&q=60'),
(205, 'Red Wine (Glass)', 'DRINK', FALSE, TRUE, 'An elegant glass of premium Chianti Classico.', 350.00, 2, 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=500&auto=format&fit=crop&q=60'),

-- Golden Dragon (Restaurant 3)
(301, 'Kung Pao Chicken', 'MAIN', TRUE, TRUE, 'Spicy stir-fried chicken with peanuts, vegetables, and chili peppers.', 340.00, 3, 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=500&auto=format&fit=crop&q=60'),
(302, 'Veg Spring Rolls', 'STARTER', FALSE, TRUE, 'Crispy rolls filled with shredded cabbage, carrots, and glass noodles.', 180.00, 3, 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=60'),
(303, 'Dim Sums (6 pcs)', 'STARTER', FALSE, TRUE, 'Steamed crystal dumplings filled with seasoned water chestnuts and vegetables.', 240.00, 3, 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500&auto=format&fit=crop&q=60'),
(304, 'Hakka Noodles', 'MAIN', FALSE, TRUE, 'Stir-fried noodles tossed with crisp vegetables and savory soy sauce.', 290.00, 3, 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&auto=format&fit=crop&q=60'),
(305, 'Jasmine Tea', 'DRINK', FALSE, TRUE, 'Freshly brewed green tea scented with fragrant jasmine blossoms.', 90.00, 3, 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=60'),

-- Taco Loco (Restaurant 4)
(401, 'Street Tacos', 'MAIN', TRUE, TRUE, 'Three soft corn tortillas filled with cilantro, onions, and spicy chipotle sauce.', 310.00, 4, 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&auto=format&fit=crop&q=60'),
(402, 'Nachos Supreme', 'STARTER', FALSE, TRUE, 'Crisp tortilla chips topped with guacamole, melted cheese, and sour cream.', 260.00, 4, 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500&auto=format&fit=crop&q=60'),
(403, 'Churros', 'DESSERT', FALSE, TRUE, 'Fried dough pastry dusted with cinnamon sugar, served with chocolate sauce.', 150.00, 4, 'https://images.unsplash.com/photo-1580136932402-eb872a08f583?w=500&auto=format&fit=crop&q=60'),
(404, 'Horchata', 'DRINK', FALSE, TRUE, 'Traditional sweet Mexican drink made from rice milk and cinnamon.', 130.00, 4, 'https://images.unsplash.com/photo-1553787499-6f9133860275?w=500&auto=format&fit=crop&q=60'),

-- Burger Bistro (Restaurant 5)
(501, 'The Craft Burger', 'MAIN', FALSE, TRUE, 'Flame-grilled beef patty, cheddar, lettuce, tomato, and gourmet signature sauce on a brioche bun.', 350.00, 5, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60'),
(502, 'Truffle Fries', 'STARTER', FALSE, TRUE, 'Golden crispy french fries tossed in truffle oil and grated parmesan.', 190.00, 5, 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&auto=format&fit=crop&q=60'),
(503, 'Buffalo Wings', 'STARTER', TRUE, TRUE, 'Spicy chicken wings served with celery sticks and blue cheese dip.', 280.00, 5, 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=500&auto=format&fit=crop&q=60'),
(504, 'Chocolate Shake', 'DRINK', FALSE, TRUE, 'Rich, creamy milkshake blended with premium dark chocolate ice cream.', 180.00, 5, 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=60'),

-- Sakura Sushi (Restaurant 6)
(601, 'Premium Sushi Platter', 'MAIN', FALSE, TRUE, '12 pieces of chef''s choice fresh nigiri and maki rolls.', 750.00, 6, 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&auto=format&fit=crop&q=60'),
(602, 'Tonkotsu Ramen', 'MAIN', FALSE, TRUE, 'Rich pork bone broth served with ramen noodles, chashu pork, soft-boiled egg, and nori.', 520.00, 6, 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&auto=format&fit=crop&q=60'),
(603, 'Edamame', 'STARTER', FALSE, TRUE, 'Steamed green soybeans lightly sprinkled with sea salt.', 140.00, 6, 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500&auto=format&fit=crop&q=60'),
(604, 'Matcha Ice Cream', 'DESSERT', FALSE, TRUE, 'Creamy house-made green tea ice cream.', 160.00, 6, 'https://images.unsplash.com/photo-1505394033641-4d324a10029a?w=500&auto=format&fit=crop&q=60'),
(605, 'Sake (Warm)', 'DRINK', FALSE, TRUE, 'A premium flask of traditional Japanese rice wine, served warm.', 400.00, 6, 'https://images.unsplash.com/photo-1609177114681-7c98867a55ad?w=500&auto=format&fit=crop&q=60');
